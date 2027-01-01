import { act, cleanup, render, renderHook } from "@testing-library/react";
import { createRef, useState } from "react";
import { flushSync } from "react-dom";
import { afterEach, expect, it, vi } from "vitest";
import type { UploadFileItem } from "../interfaces";
import { Upload, type UploadInstance, type UploadProps } from "..";
import { useUploadQueue } from "../use-upload-queue";
import { useUploadRequests, type UploadTransportProps } from "../use-upload-requests";

afterEach(cleanup);
const raw = new File(["hello"], "note.txt", { type: "text/plain" });
const initial: UploadFileItem = { uid: "one", file: raw, name: raw.name, size: raw.size, percent: 0, status: "ready" };
function setup(props: UploadTransportProps) {
  return renderHook(() => {
    const queue = useUploadQueue({ defaultValue: [initial] });
    return { ...useUploadRequests(queue, props), queue };
  });
}

type ControlledAttempt = {
  file: UploadFileItem;
  signal: AbortSignal;
  onProgress: (percent: number, event?: ProgressEvent) => void;
  resolve: (value?: { url?: string; thumbnailUrl?: string; [key: string]: unknown } | void) => void;
  reject: (reason?: unknown) => void;
};

function createControlledAttempt(
  file: UploadFileItem,
  context: { signal: AbortSignal; onProgress: (percent: number, event?: ProgressEvent) => void },
) {
  let resolve!: ControlledAttempt["resolve"];
  let reject!: ControlledAttempt["reject"];
  const promise = new Promise<{ url?: string; thumbnailUrl?: string; [key: string]: unknown } | void>((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return {
    attempt: { file, signal: context.signal, onProgress: context.onProgress, resolve, reject },
    promise,
  };
}

it.each(["throw", "reject"] as const)("reports an observer %s without interrupting failure and retry", async failure => {
  const ref = createRef<UploadInstance>();
  const reportError = vi.fn();
  const transportError = new Error("Upload failed");
  const progressObserverError = new Error("Progress callback failed");
  const errorObserverError = new Error("Error callback failed");
  const successObserverError = new Error("Success callback failed");
  const observer = (error: Error) => vi.fn(() => {
    if (failure === "throw") throw error;
    return Promise.reject(error);
  });
  const onProgress = observer(progressObserverError);
  const onError = observer(errorObserverError);
  const onSuccess = observer(successObserverError);
  const event = new ProgressEvent("progress", { loaded: 30, total: 100, lengthComputable: true });
  const request = vi.fn<NonNullable<UploadProps["request"]>>()
    .mockImplementationOnce(async (_file, ctx) => {
      ctx.onProgress(30, event);
      throw transportError;
    })
    .mockImplementationOnce(async () => ({ stored: true }));
  vi.stubGlobal("reportError", reportError);
  try {
    render(<Upload ref={ref} defaultValue={[initial]} editMode="direct" autoUpload={false}
      request={request} onProgress={onProgress} onError={onError} onSuccess={onSuccess} />);
    await act(async () => { await expect(ref.current!.submit()).resolves.toBeUndefined(); });
    const failed = ref.current!.getFiles()[0];
    expect(failed).toMatchObject({ status: "error", percent: 0, error: transportError });
    expect(onProgress).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ status: "uploading", percent: 30 }), event);
    expect(onError).toHaveBeenCalledExactlyOnceWith(failed);
    await act(async () => { await expect(ref.current!.retry(failed)).resolves.toBeUndefined(); });
    const accepted = ref.current!.getFiles()[0];
    expect(accepted).toMatchObject({ status: "success", percent: 100, response: { stored: true } });
    expect(accepted.error).toBeUndefined();
    expect(onSuccess).toHaveBeenCalledExactlyOnceWith(accepted);
    expect(reportError.mock.calls).toEqual([[progressObserverError], [errorObserverError], [successObserverError]]);
  } finally {
    vi.unstubAllGlobals();
  }
});

it.each([
  { lock: "disabled", complete: "resolve", status: "success", percent: 100 },
  { lock: "readOnly", complete: "reject", status: "error", percent: 0 },
] as const)("keeps updating an active request while suppressing transport callbacks when $lock", async ({ lock, complete, status, percent }) => {
  const ref = createRef<UploadInstance>();
  const onProgress = vi.fn(), onSuccess = vi.fn(), onError = vi.fn();
  let active: ControlledAttempt | undefined;
  const request = vi.fn<NonNullable<UploadProps["request"]>>((file, ctx) => {
    const created = createControlledAttempt(file, ctx);
    active = created.attempt;
    return created.promise;
  });
  const upload = (locked: boolean) => <Upload ref={ref} editMode="direct" autoUpload={false}
    defaultValue={[initial]} request={request} onProgress={onProgress}
    onSuccess={onSuccess} onError={onError} {...{ [lock]: locked }} />;
  const view = render(upload(false));
  let firstSubmit!: Promise<void>;
  await act(async () => { firstSubmit = ref.current!.submit(); });
  expect(request).toHaveBeenCalledTimes(1);
  view.rerender(upload(true));
  const progress = new ProgressEvent("progress", { loaded: 45, total: 100, lengthComputable: true });
  act(() => active!.onProgress(45, progress));
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "uploading", percent: 45 });
  expect(onProgress).not.toHaveBeenCalled();
  await act(async () => {
    if (complete === "resolve") active!.resolve({ finished: true });
    else active!.reject(new Error("finished"));
    await firstSubmit;
  });
  expect(ref.current!.getFiles()[0]).toMatchObject({ status, percent });
  expect(onSuccess).not.toHaveBeenCalled();
  expect(onError).not.toHaveBeenCalled();

  view.rerender(upload(false));
  let secondSubmit!: Promise<void>;
  await act(async () => { secondSubmit = ref.current!.retry(initial); });
  await act(async () => {
    active!.onProgress(45, progress);
    active!.resolve({ stored: true });
    await secondSubmit;
  });
  expect(request).toHaveBeenCalledTimes(2);
  expect(onProgress).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ percent: 45 }), progress);
  expect(onSuccess).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ status: "success", response: { stored: true } }));
});

it("cancels a pending request and ignores its progress and completion after retry", async () => {
  const calls: ControlledAttempt[] = [];
  const abort = vi.fn(), success = vi.fn();
  const { result } = setup({
    request: (file, ctx) => {
      ctx.signal.addEventListener("abort", abort);
      const created = createControlledAttempt(file, ctx);
      calls.push(created.attempt);
      return created.promise;
    },
    onSuccess: success,
  });
  let firstPending!: Promise<void>;
  await act(async () => { firstPending = result.current.submit(); });
  act(() => result.current.abort(initial));
  expect(abort).toHaveBeenCalledOnce();
  expect(result.current.queue.files[0].status).toBe("canceled");
  let secondPending!: Promise<void>;
  await act(async () => { secondPending = result.current.retry(initial); });
  await act(async () => {
    calls[0].onProgress(50);
    calls[0].resolve({ stale: true });
    await firstPending;
  });
  expect(result.current.queue.files[0].status).toBe("uploading");
  await act(async () => {
    calls[1].resolve({ ok: true });
    await secondPending;
  });
  expect(result.current.queue.files[0]).toMatchObject({ status: "success", percent: 100, response: { ok: true } });
  expect(success).toHaveBeenCalledOnce();
});

it.each([
  { disposition: "returns false", before: () => false, reports: false },
  { disposition: "resolves false", before: async () => false, reports: false },
  { disposition: "throws", before: () => { throw new Error("Approval unavailable"); }, reports: true },
  { disposition: "rejects", before: async () => { throw new Error("Approval unavailable"); }, reports: true },
])("can retry when beforeUpload $disposition", async ({ before, reports }) => {
  const ref = createRef<UploadInstance>();
  const beforeUpload = vi.fn().mockImplementationOnce(before).mockReturnValue(true);
  const onError = vi.fn();
  const request = vi.fn(async () => ({ stored: true }));
  render(<Upload ref={ref} defaultValue={[initial]} editMode="direct" autoUpload={false}
    beforeUpload={beforeUpload} request={request} onError={onError} />);

  await act(async () => { await ref.current!.submit(); });
  expect(request).not.toHaveBeenCalled();
  expect(ref.current!.getFiles()[0].status).toBe(reports ? "error" : "ready");
  expect(onError.mock.calls.map(([file]) => file.error.message)).toEqual(reports ? ["Approval unavailable"] : []);

  await act(async () => { await ref.current!.retry(initial); });
  expect(beforeUpload).toHaveBeenCalledTimes(2);
  expect(request).toHaveBeenCalledTimes(1);
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "success", response: { stored: true } });
});

it("validates transformed file size before dispatch and allows a subsequent retry", async () => {
  const rejected = vi.fn(), request = vi.fn(async () => undefined);
  const guard = vi.fn().mockResolvedValueOnce(new Blob(["too large"])).mockResolvedValueOnce(raw);
  const { result } = setup({ request, beforeUpload: guard, maxFileSize: 5, onRejected: rejected });
  await act(() => result.current.submit());
  expect(request).not.toHaveBeenCalled();
  expect(result.current.queue.files[0].status).toBe("ready");
  expect(rejected.mock.calls[0][0][0].reason).toBe("max-file-size");
  await act(() => result.current.retry(initial));
  expect(request).toHaveBeenCalledOnce();
});

it.each([false, true])("rechecks transport after the uploading notification (disabled: %s)", async disabled => {
  const original = vi.fn(async () => undefined);
  const latest = vi.fn<NonNullable<UploadProps["request"]>>(() => new Promise(() => {}));
  const { result } = renderHook(() => {
    const [started, setStarted] = useState(false);
    const queue = useUploadQueue({
      defaultValue: [initial],
      onChange: items => {
        if (items[0]?.status === "uploading") flushSync(() => setStarted(true));
      },
    });
    return {
      ...useUploadRequests(queue, started
        ? { request: latest, disabled }
        : { request: original }),
      queue,
    };
  });
  await act(async () => { void result.current.submit(); });
  expect(original).not.toHaveBeenCalled();
  expect(latest).toHaveBeenCalledTimes(disabled ? 0 : 1);
  expect(result.current.queue.files[0].status).toBe(disabled ? "ready" : "uploading");
});

it("restores the original file and error when a transformed upload cannot dispatch", async () => {
  const converted = new File(["transformed"], "note.bin", { type: "application/octet-stream" });
  const earlierError = new Error("previous attempt");
  const startItem: UploadFileItem = { ...initial, type: raw.type, status: "error", error: earlierError, percent: 19 };
  const send = vi.fn<NonNullable<UploadProps["request"]>>(async () => undefined);
  const { result } = renderHook(() => {
    const [disabled, setDisabled] = useState(false);
    const queue = useUploadQueue({
      defaultValue: [startItem],
      onChange: items => {
        if (items[0]?.status === "uploading") flushSync(() => setDisabled(true));
      },
    });
    const requests = useUploadRequests(queue, { disabled, request: send, beforeUpload: () => converted });
    return { queue, requests };
  });
  await act(() => result.current.requests.retry(startItem));
  const [restored] = result.current.queue.files;
  expect(send).not.toHaveBeenCalled();
  expect(restored.file).toBe(raw);
  expect(restored).toMatchObject({ size: raw.size, type: raw.type, status: "error", error: earlierError, percent: 19 });
});

it("deduplicates pending guards and cancels transport on unmount", async () => {
  let allow!: (value: boolean) => void;
  const beforeUpload = vi.fn(() => new Promise<boolean>(done => { allow = done; })), abort = vi.fn();
  const { result, unmount } = setup({
    beforeUpload,
    request: (_file, { signal }) => new Promise(() => { signal.addEventListener("abort", abort); }),
  });
  await act(async () => {
    void result.current.submit();
    void result.current.retry(initial);
    allow(true);
  });
  expect(beforeUpload).toHaveBeenCalledOnce();
  unmount();
  expect(abort).toHaveBeenCalledOnce();
});

it.each(["success", "error"] as const)("does not abort a request's signal after it reports %s", async status => {
  const abort = vi.fn();
  const { result } = setup({
    request: async (_file, { signal }) => {
      signal.addEventListener("abort", abort);
      if (status === "error") throw new Error("failed");
      return { uploaded: true };
    },
  });
  await act(async () => { await result.current.submit(); });
  expect(result.current.queue.files[0].status).toBe(status);
  expect(abort).not.toHaveBeenCalled();
});

it.each(["abort", "remove"] as const)("keeps the same-uid replacement installed by the transport's %s handler", async operation => {
  const replacement = new File(["new"], "replacement.txt", { type: "text/plain" });
  const next: UploadFileItem = { ...initial, file: replacement, name: replacement.name, size: replacement.size };
  const ref = createRef<UploadInstance>();
  const snapshots: ControlledAttempt[] = [];
  const onRemove = vi.fn();
  const onSuccess = vi.fn();
  function Owner() {
    const [files, setFiles] = useState([initial]);
    return <Upload ref={ref} editMode="direct" autoUpload={false} value={files} onChange={setFiles}
      onRemove={onRemove} onSuccess={onSuccess} request={(file, ctx) => {
        ctx.signal.addEventListener("abort", () => flushSync(() => setFiles([next])));
        const created = createControlledAttempt(file, ctx);
        snapshots.push(created.attempt);
        return created.promise;
      }} />;
  }
  render(<Owner />);
  let firstPending!: Promise<void>;
  await act(async () => { firstPending = ref.current!.submit(); });
  expect(ref.current!.getFiles()[0].status).toBe("uploading");
  await act(async () => { await ref.current![operation](initial); });
  expect(ref.current!.getFiles()).toEqual([next]);
  expect(onRemove).not.toHaveBeenCalled();

  await act(async () => {
    snapshots[0].resolve({ obsolete: true });
    await firstPending;
  });
  expect(onSuccess).not.toHaveBeenCalled();
  let secondPending!: Promise<void>;
  await act(async () => { secondPending = ref.current!.submit(); });
  expect(snapshots).toHaveLength(2);
  expect(snapshots[1].file.file).toBe(replacement);
  await act(async () => {
    snapshots[1].resolve({ accepted: true });
    await secondPending;
  });
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "success", response: { accepted: true } });
  expect(onSuccess).toHaveBeenCalledOnce();
});

it("retires a request when the owner replaces a URL-only item with the same uid", async () => {
  const ref = createRef<UploadInstance>();
  const oldItem: UploadFileItem = { uid: "remote", url: "/old.txt", status: "ready", percent: 0 };
  const newItem = { ...oldItem, url: "/replacement.txt" };
  const requests: ControlledAttempt[] = [];
  const abort = vi.fn(), progress = vi.fn(), failure = vi.fn(), success = vi.fn();
  let updateOwner!: (items: UploadFileItem[]) => void;
  function Owner() {
    const [files, setFiles] = useState([oldItem]);
    updateOwner = setFiles;
    return <Upload ref={ref} editMode="direct" autoUpload={false}
      value={files} onChange={setFiles} onProgress={progress} onError={failure} onSuccess={success}
      request={(file, ctx) => {
        ctx.signal.addEventListener("abort", abort);
        const created = createControlledAttempt(file, ctx);
        requests.push(created.attempt);
        return created.promise;
      }} />;
  }
  render(<Owner />);
  let firstPending!: Promise<void>;
  await act(async () => { firstPending = ref.current!.submit(); });
  expect(requests[0].file.url).toBe(oldItem.url);
  act(() => updateOwner([newItem]));
  expect(abort).toHaveBeenCalledTimes(1);

  let secondPending!: Promise<void>;
  await act(async () => { secondPending = ref.current!.submit(); });
  expect(requests.map(req => req.file.url)).toEqual([oldItem.url, newItem.url]);
  const event = new ProgressEvent("progress", { loaded: 60, total: 100, lengthComputable: true });
  await act(async () => {
    requests[0].onProgress(60, event);
    requests[0].reject(new Error("superseded"));
    await firstPending;
  });
  expect(ref.current!.getFiles()[0]).toMatchObject({ url: newItem.url, status: "uploading", percent: 0 });
  expect(progress).not.toHaveBeenCalled();
  expect(failure).not.toHaveBeenCalled();
  expect(success).not.toHaveBeenCalled();

  await act(async () => {
    requests[1].resolve({ accepted: true });
    await secondPending;
  });
  expect(ref.current!.getFiles()[0]).toMatchObject({ url: newItem.url, status: "success", response: { accepted: true } });
  expect(success).toHaveBeenCalledExactlyOnceWith(ref.current!.getFiles()[0]);
});

it.each(["success", "error"] as const)("reports only the retried request when onChange retries after %s", async status => {
  const ref = createRef<UploadInstance>();
  const requests: ControlledAttempt[] = [];
  const success = vi.fn(), failure = vi.fn();

  function Owner() {
    const [files, setFiles] = useState([initial]);
    return <Upload ref={ref} editMode="direct" autoUpload={false} value={files}
      onChange={next => {
        if (!next) return;
        setFiles(next);
        const item = next[0];
        if (requests.length === 1 && item?.status === status) void ref.current!.retry(item);
      }}
      onSuccess={success} onError={failure}
      request={(file, ctx) => {
        const created = createControlledAttempt(file, ctx);
        requests.push(created.attempt);
        return created.promise;
      }} />;
  }

  render(<Owner />);
  let firstPending!: Promise<void>;
  await act(async () => { firstPending = ref.current!.submit(); });
  expect(requests).toHaveLength(1);
  await act(async () => {
    if (status === "success") requests[0].resolve({ superseded: true });
    else requests[0].reject(new Error("Superseded failure"));
    await firstPending;
  });
  expect(requests).toHaveLength(2);
  expect(ref.current!.getFiles()[0].status).toBe("uploading");
  expect(success).not.toHaveBeenCalled();
  expect(failure).not.toHaveBeenCalled();

  await act(async () => {
    requests[1].resolve({ accepted: true });
  });
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "success", response: { accepted: true } });
  expect(success).toHaveBeenCalledExactlyOnceWith(ref.current!.getFiles()[0]);
  expect(failure).not.toHaveBeenCalled();
});

it.each(["success", "error"] as const)("reports current queue metadata on progress and %s", async status => {
  const ref = createRef<UploadInstance>();
  let active!: ControlledAttempt;
  let updateOwner!: (files: UploadFileItem[]) => void;
  const progress = vi.fn(), success = vi.fn(), failure = vi.fn();
  const starter: UploadFileItem = { ...initial, url: "https://example.test/original" };
  function Owner() {
    const [files, setFiles] = useState([starter]);
    updateOwner = setFiles;
    return <Upload ref={ref} editMode="direct" autoUpload={false} value={files} onChange={setFiles}
      onProgress={progress} onSuccess={success} onError={failure}
      request={(file, ctx) => {
        const created = createControlledAttempt(file, ctx);
        active = created.attempt;
        return created.promise;
      }} />;
  }
  render(<Owner />);
  let pending!: Promise<void>;
  await act(async () => { pending = ref.current!.submit(); });
  expect(active.file).toMatchObject({ file: raw, name: starter.name, url: starter.url });
  const name = "renamed.txt", url = "https://example.test/renamed";
  act(() => updateOwner([{ ...ref.current!.getFiles()[0], name, url }]));

  const event = new ProgressEvent("progress", { loaded: 37, total: 100, lengthComputable: true });
  act(() => active.onProgress(37, event));
  const projectedProgress = ref.current!.getFiles()[0];
  expect(projectedProgress).toMatchObject({ file: raw, name, url, percent: 37 });
  expect(progress).toHaveBeenCalledExactlyOnceWith(projectedProgress, event);
  expect(progress.mock.calls[0][0]).not.toBe(projectedProgress);

  const payload = { message: "Transport result" };
  await act(async () => {
    if (status === "success") active.resolve(payload);
    else active.reject(payload);
    await pending;
  });
  const completed = ref.current!.getFiles()[0];
  const output = status === "success" ? success : failure;
  const other = status === "success" ? failure : success;
  expect(completed).toMatchObject({ file: raw, name, url, status });
  expect(output).toHaveBeenCalledExactlyOnceWith(completed);
  expect(output.mock.calls[0][0]).not.toBe(completed);
  expect(other).not.toHaveBeenCalled();
});

it("clears auto-mirrored local blob thumbnailUrl when request resolves only url and falls back to url in picture-card", async () => {
  const revoke = vi.fn();
  const create = vi.fn(() => "blob:only-url");
  vi.stubGlobal("URL", class extends URL {
    static createObjectURL = create;
    static revokeObjectURL = revoke;
  });
  try {
    const ref = createRef<UploadInstance>();
    const onSuccess = vi.fn();
    const request = vi.fn<NonNullable<UploadProps["request"]>>(async () => ({
      url: "https://cdn.example.test/only-url.png",
    }));
    const view = render(
      <Upload
        ref={ref}
        editMode="direct"
        listType="picture-card"
        autoUpload={false}
        onSuccess={onSuccess}
        request={request}
      />,
    );
    const input = view.container.querySelector('input[type="file"]') as HTMLInputElement;
    const image = new File(["img"], "only-url.png", { type: "image/png" });
    await act(async () => {
      Object.defineProperty(input, "files", { value: [image], configurable: true });
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(ref.current!.getFiles()[0]).toMatchObject({
      url: "blob:only-url",
      thumbnailUrl: "blob:only-url",
    });

    await act(async () => {
      await ref.current!.submit();
    });

    const uploaded = ref.current!.getFiles()[0];
    expect(uploaded.status).toBe("success");
    expect(uploaded.url).toBe("https://cdn.example.test/only-url.png");
    expect(uploaded.thumbnailUrl).toBeUndefined();
    expect(onSuccess).toHaveBeenCalledTimes(1);
    expect(onSuccess.mock.calls[0][0].thumbnailUrl).toBeUndefined();
    expect(revoke).toHaveBeenCalledWith("blob:only-url");
    expect(view.container.querySelector("img")?.getAttribute("src")).toBe("https://cdn.example.test/only-url.png");
  } finally {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  }
});

it("preserves distinct custom thumbnailUrl when request resolves only url", async () => {
  const ref = createRef<UploadInstance>();
  const customItem: UploadFileItem = {
    uid: "custom-thumb",
    name: "photo.png",
    type: "image/png",
    file: new File(["img"], "photo.png", { type: "image/png" }),
    url: "https://local.example.test/original.png",
    thumbnailUrl: "https://local.example.test/custom-thumb.png",
    status: "ready",
    percent: 0,
  };
  const view = render(
    <Upload
      ref={ref}
      editMode="direct"
      listType="picture-card"
      autoUpload={false}
      defaultValue={[customItem]}
      request={async () => ({ url: "https://cdn.example.test/only-url.png" })}
    />,
  );
  await act(async () => {
    await ref.current!.submit();
  });
  const uploaded = ref.current!.getFiles()[0];
  expect(uploaded.status).toBe("success");
  expect(uploaded.url).toBe("https://cdn.example.test/only-url.png");
  expect(uploaded.thumbnailUrl).toBe("https://local.example.test/custom-thumb.png");
  expect(view.container.querySelector("img")?.getAttribute("src")).toBe("https://local.example.test/custom-thumb.png");
});
