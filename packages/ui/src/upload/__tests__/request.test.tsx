import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { createRef, useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { Upload, type UploadFileItem, type UploadInstance, type UploadProps } from "..";
import { isAcceptedFile } from "../utils/accept";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("matches accept rules by MIME family or case-insensitive extension", () => {
  const raw = new File(["body"], "photo.JPG", { type: "image/jpeg" });
  expect(isAcceptedFile(raw, " application/pdf, .jpg ")).toBe(true);
  expect(isAcceptedFile(raw, "image/*")).toBe(true);
  expect(isAcceptedFile(raw, ".jpeg,application/pdf")).toBe(false);
});

it("clamps onProgress, merges non-empty url/thumbnailUrl on resolve, and keeps files ready when request is omitted", async () => {
  const ref = createRef<UploadInstance>();
  const onProgress = vi.fn();
  const onSuccess = vi.fn();
  const raw = new File(["hello"], "photo.png", { type: "image/png" });

  let reportProgress!: (percent: number, event?: ProgressEvent) => void;
  let resolveUpload!: (result: { url?: string; thumbnailUrl?: string; id: number }) => void;

  const request = vi.fn<NonNullable<UploadProps["request"]>>((_file, ctx) => {
    reportProgress = ctx.onProgress;
    return new Promise(resolve => {
      resolveUpload = resolve;
    });
  });

  function Controlled({ withRequest }: { withRequest: boolean }) {
    const [files, setFiles] = useState<UploadFileItem[]>([]);
    return (
      <Upload
        ref={ref}
        value={files}
        onChange={setFiles}
        resolveType="file"
        request={withRequest ? request : undefined}
        onProgress={onProgress}
        onSuccess={onSuccess}
      />
    );
  }

  const view = render(<Controlled withRequest={false} />);
  await act(async () => {
    fireEvent.change(view.container.querySelector('input[type="file"]')!, { target: { files: [raw] } });
  });
  expect(ref.current!.getFiles()[0]?.status).toBe("ready");
  await act(async () => {
    await ref.current!.submit();
  });
  expect(ref.current!.getFiles()[0]?.status).toBe("ready");

  view.rerender(<Controlled withRequest />);
  let pending!: Promise<void>;
  await act(async () => {
    pending = ref.current!.submit();
  });
  expect(request).toHaveBeenCalledOnce();

  act(() => {
    reportProgress(-15);
    reportProgress(145);
  });
  expect(onProgress.mock.calls.map(([, evt]) => evt.percent)).toEqual([0, 100]);

  await act(async () => {
    resolveUpload({ id: 7, url: "https://cdn.example.com/photo.png", thumbnailUrl: "https://cdn.example.com/photo-thumb.png" });
    await pending;
  });

  const uploaded = ref.current!.getFiles()[0]!;
  expect(uploaded).toMatchObject({
    status: "success",
    percent: 100,
    url: "https://cdn.example.com/photo.png",
    thumbnailUrl: "https://cdn.example.com/photo-thumb.png",
    response: { id: 7, url: "https://cdn.example.com/photo.png", thumbnailUrl: "https://cdn.example.com/photo-thumb.png" },
  });
  expect(onSuccess).toHaveBeenCalledExactlyOnceWith(uploaded);
});

it("aborts AbortSignal and ignores AbortError rejection without overwriting canceled status or firing onError", async () => {
  const ref = createRef<UploadInstance>();
  const onError = vi.fn();
  const onProgress = vi.fn();
  const raw = new File(["hello"], "doc.pdf", { type: "application/pdf" });
  const initial: UploadFileItem = { uid: "doc-1", name: raw.name, file: raw, status: "ready", percent: 0 };

  let capturedSignal!: AbortSignal;
  let reportProgress!: (percent: number) => void;
  const request = vi.fn<NonNullable<UploadProps["request"]>>((_file, { signal, onProgress: progress }) => {
    capturedSignal = signal;
    reportProgress = progress;
    return new Promise((_resolve, reject) => {
      signal.addEventListener("abort", () => {
        reject(new DOMException("Aborted", "AbortError"));
      });
    });
  });

  render(<Upload ref={ref} defaultValue={[initial]} autoUpload={false} request={request} onError={onError} onProgress={onProgress} />);
  let pending!: Promise<void>;
  await act(async () => {
    pending = ref.current!.submit();
  });
  expect(ref.current!.getFiles()[0]?.status).toBe("uploading");

  await act(async () => {
    ref.current!.abort(initial);
    reportProgress(80);
    await pending;
  });

  expect(capturedSignal.aborted).toBe(true);
  expect(ref.current!.getFiles()[0]).toMatchObject({ status: "canceled", percent: 0 });
  expect(onProgress).not.toHaveBeenCalled();
  expect(onError).not.toHaveBeenCalled();
});

it("emits a one-time DEV warning when controlled value is provided without onChange on interactive Upload", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const item: UploadFileItem = { uid: "1", name: "a.txt", status: "success", percent: 100 };
  const view = render(<Upload value={[item]} disabled />);
  expect(warn).not.toHaveBeenCalled();
  view.rerender(<Upload value={[item]} />);
  expect(warn).toHaveBeenCalledTimes(1);
  expect(warn.mock.calls[0]?.[0]).toContain("[Upload]");
  view.rerender(<Upload value={[]} />);
  expect(warn).toHaveBeenCalledTimes(1);
});
