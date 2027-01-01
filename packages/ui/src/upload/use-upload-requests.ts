"use client";
import { isBlob, isFile } from "./utils/file-types";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { useRef } from "react";
import type { UploadBeforeUpload, UploadFileItem, UploadProgressEvent, UploadRejectedFile } from "./interfaces";
import type { useUploadQueue } from "./use-upload-queue";
import { isAcceptedFile } from "./utils/accept";

type Queue = ReturnType<typeof useUploadQueue>;
export interface UploadTransportProps {
  disabled?: boolean;
  readOnly?: boolean;
  accept?: string;
  maxFileSize?: number;
  maxTotalSize?: number;
  beforeUpload?: UploadBeforeUpload;
  request?: (
    file: UploadFileItem,
    context: {
      signal: AbortSignal;
      onProgress: (percent: number, event?: ProgressEvent) => void;
    },
  ) => Promise<{ url?: string; thumbnailUrl?: string; [key: string]: unknown } | void>;
  onRejected?: (files: UploadRejectedFile[]) => void;
  onProgress?: (file: UploadFileItem, event: UploadProgressEvent) => void;
  onSuccess?: (file: UploadFileItem) => void;
  onError?: (file: UploadFileItem) => void;
}
interface Attempt {
  original?: File;
  originalUrl?: string;
  prepared?: File;
  reservedSize?: number;
  controller?: AbortController;
}
function matchesSource(attempt: Attempt, item: UploadFileItem) {
  return item.file
    ? item.file === attempt.original || item.file === attempt.prepared
    : attempt.original === undefined && item.url === attempt.originalUrl;
}
function stop(controller?: AbortController) {
  try { controller?.abort(); } catch { /* The attempt has already been detached. */ }
}

export function useUploadRequests(queue: Queue, props: UploadTransportProps & { canInteract?: () => boolean }) {
  const state = useRef({ queue, props });
  const attempts = useRef(new Map<string, Attempt>());
  const interrupted = useRef(new Map<string, { attempt: Attempt; status: UploadFileItem["status"] }>());
  const mounted = useRef(true);
  function detach(uid: string) {
    const attempt = attempts.current.get(uid);
    attempts.current.delete(uid);
    stop(attempt?.controller);
  }
  useLayoutEffect(() => {
    state.current = { queue, props };
    for (const [uid, attempt] of attempts.current) {
      const item = queue.getFiles().find(file => file.uid === uid);
      if (!item || !matchesSource(attempt, item)) detach(uid);
    }
  });
  useLayoutEffect(() => {
    const registered = attempts.current;
    mounted.current = true;
    const canceled = interrupted.current;
    // Activity retains state when it disconnects effects. Outright unmount
    // has no subsequent setup, so it never publishes a model update here.
    for (const [uid, { attempt, status }] of canceled) {
      canceled.delete(uid);
      const item = state.current.queue.getFiles().find(file => file.uid === uid);
      if (item && item.status === status && status !== "canceled" &&
        matchesSource(attempt, item)) {
        state.current.queue.patch(uid, { status: "canceled", percent: 0 });
      }
    }
    return () => {
      mounted.current = false;
      const files = new Map(state.current.queue.files.map(file => [file.uid, file]));
      for (const [uid, attempt] of registered) {
        const item = files.get(uid);
        if (item && item.status !== "success" && item.status !== "removed") {
          canceled.set(uid, { attempt, status: item.status });
        }
        detach(uid);
      }
    };
  }, []);
  function blocked() {
    const { props } = state.current;
    return !mounted.current || props.disabled || props.readOnly || props.canInteract?.() === false;
  }
  async function start(file: UploadFileItem) {
    if (blocked() || attempts.current.has(file.uid)) return;
    const attempt: Attempt = { original: file.file, originalUrl: file.url };
    attempts.current.set(file.uid, attempt);
    let item = file;
    let dispatched = false;
    function queuedItem() {
      return state.current.queue.getFiles().find(entry =>
        entry.uid === file.uid && matchesSource(attempt, entry));
    }
    function current() {
      if (mounted.current && attempts.current.get(file.uid) === attempt) return queuedItem();
    }
    function settleError(error?: unknown) {
      if (!current()) return;
      attempts.current.delete(file.uid);
      state.current.queue.patch(file.uid, { status: "error", percent: 0, error });
      const updated = queuedItem();
      // Publishing the queue update can synchronously start a replacement attempt.
      if (blocked() || attempts.current.has(file.uid) || updated?.status !== "error" || updated.file !== item.file) return;
      notifyService(globalThis.document, state.current.props.onError, { ...updated });
    }
    try {
      const prepared = await state.current.props.beforeUpload?.(file);
      if (!current() || blocked() || prepared === false) return;
      const config = state.current.props;
      const previous = state.current.queue.getFiles().find(entry => entry.uid === file.uid);
      if (!previous) return;
      item = previous;
      const transformed: Partial<UploadFileItem> = {};
      if (isBlob(prepared)) {
        const raw = isFile(prepared) ? prepared : new File([prepared], file.name ?? "file", { type: prepared.type });
        const others = state.current.queue.getFiles().reduce((sum, entry) => sum + (entry.uid === file.uid ? 0 :
          attempts.current.get(entry.uid)?.reservedSize ?? entry.size ?? 0), 0);
        const reason = !isAcceptedFile(raw, config.accept) ? "accept" :
          config.maxFileSize !== undefined && raw.size > config.maxFileSize ? "max-file-size" :
          config.maxTotalSize !== undefined && raw.size + others > config.maxTotalSize ? "max-total-size" : undefined;
        if (reason) { config.onRejected?.([{ file: raw, reason }]); return; }
        attempt.prepared = raw;
        attempt.reservedSize = raw.size;
        Object.assign(transformed, { file: raw, type: raw.type, size: raw.size });
        item = { ...previous, ...transformed };
      }
      state.current.queue.patch(file.uid, { ...transformed, status: "uploading", percent: 0, error: undefined });
      if (!current()) return;
      const transport = state.current.props;
      if (blocked() || !transport.request) {
        const latest = state.current.queue.getFiles().find(entry => entry.uid === file.uid);
        if (latest?.status === "uploading") {
          const original = attempt.prepared && latest.file === attempt.prepared
            ? { file: previous.file, type: previous.type, size: previous.size }
            : {};
          state.current.queue.patch(file.uid, { ...original, status: previous.status, percent: previous.percent, error: previous.error });
        }
        return;
      }
      const controller = new AbortController();
      attempt.controller = controller;
      const requestFn = transport.request;
      const onProgress = (percent: number, rawEvent?: ProgressEvent) => {
        if (!current() || controller.signal.aborted) return;
        const nextPercent = Number.isFinite(percent) ? Math.min(100, Math.max(0, percent)) : 0;
        state.current.queue.patch(file.uid, { status: "uploading", percent: nextPercent });
        const updated = current();
        if (!blocked() && updated?.status === "uploading" && Object.is(updated.percent, nextPercent)) {
          const progressEvent: UploadProgressEvent = rawEvent && Object.isExtensible(rawEvent)
            ? Object.assign(rawEvent, { percent: nextPercent })
            : Object.assign(new ProgressEvent("progress", { lengthComputable: true, loaded: nextPercent, total: 100 }), { percent: nextPercent });
          notifyService(globalThis.document, state.current.props.onProgress, { ...updated }, progressEvent);
        }
      };
      dispatched = true;
      let result: { url?: string; thumbnailUrl?: string; [key: string]: unknown } | void;
      try {
        result = await Promise.resolve().then(() => requestFn(item, { signal: controller.signal, onProgress }));
      } catch (error) {
        if (!current() || controller.signal.aborted) return;
        settleError(error);
        return;
      }
      const latestItem = current();
      if (!latestItem || controller.signal.aborted) return;
      attempts.current.delete(file.uid);
      const record = result && typeof result === "object" ? (result as Record<string, unknown>) : undefined;
      const resolvedUrl = typeof record?.url === "string" && record.url.trim() ? record.url : undefined;
      const resolvedThumb = typeof record?.thumbnailUrl === "string" && record.thumbnailUrl.trim() ? record.thumbnailUrl : undefined;
      const clearMirroredThumb = Boolean(
        resolvedUrl && !resolvedThumb && latestItem.thumbnailUrl && latestItem.thumbnailUrl === latestItem.url,
      );
      if (resolvedUrl && !item.file) attempt.originalUrl = resolvedUrl;
      state.current.queue.patch(file.uid, {
        status: "success",
        percent: 100,
        response: result,
        error: undefined,
        ...(resolvedUrl ? { url: resolvedUrl } : {}),
        ...(resolvedThumb ? { thumbnailUrl: resolvedThumb } : clearMirroredThumb ? { thumbnailUrl: undefined } : {}),
      });
      const updated = queuedItem();
      if (blocked() || attempts.current.has(file.uid) || updated?.status !== "success" || updated.file !== item.file) return;
      notifyService(globalThis.document, state.current.props.onSuccess, { ...updated });
      return;
    } catch (error) {
      settleError(error);
    } finally {
      if (attempts.current.get(file.uid) === attempt && (!dispatched || !current())) {
        detach(file.uid);
      }
    }
  }
  async function submit(file?: UploadFileItem) {
    const { queue, props } = state.current;
    if (blocked() || !props.request) return;
    const targets = queue.getFiles().filter(item => file ? item.uid === file.uid : ["ready", "canceled", "error"].includes(item.status));
    await Promise.all(targets.map(start));
  }
  function abort(file?: UploadFileItem) {
    if (blocked()) return;
    const targets = file ? [[file.uid, attempts.current.get(file.uid)] as const] : [...attempts.current];
    const files = new Map(state.current.queue.getFiles().map(item => [item.uid, item]));
    for (const [uid, attempt] of targets) {
      const target = files.get(uid);
      if (!target) continue;
      const stillQueued = () => state.current.queue.getFiles().some(item =>
        item.uid === uid && item.file === target.file && item.url === target.url);
      if (!stillQueued() || attempts.current.get(uid) !== attempt) continue;
      detach(uid);
      // A transport abort can synchronously replace the item or start another request.
      if (mounted.current && !attempts.current.has(uid) && stillQueued())
        state.current.queue.patch(uid, { status: "canceled", percent: 0 });
    }
  }
  return { submit, abort, retry: submit, detach };
}
