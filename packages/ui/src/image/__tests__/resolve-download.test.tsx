import { createRef } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import {
  Image,
  ImagePreview,
  ImagePreviewGroup,
  previewImage,
  type ImagePreviewGroupInstance,
} from "../index";

afterEach(async () => {
  previewImage.resetDefaultOptions();
  await act(async () => previewImage.close());
  cleanup();
  vi.unstubAllGlobals();
});

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

it("renders initial src directly and retries once via resolveUrl on thumbnail 403 error before falling back", async () => {
  const resolveUrl = vi
    .fn()
    .mockResolvedValueOnce("https://oss.example.com/thumb-refreshed.jpg");
  const onLoad = vi.fn();
  const onError = vi.fn();

  const view = render(
    <Image
      src="https://oss.example.com/thumb-expired.jpg"
      fallbackSrc="https://oss.example.com/fallback.jpg"
      alt="Contract"
      resolveUrl={resolveUrl}
      onLoad={onLoad}
      onError={onError}
    />,
  );
  expect(resolveUrl).not.toHaveBeenCalled();
  const firstImg = screen.getByRole("button");
  expect(firstImg.getAttribute("src")).toBe(
    "https://oss.example.com/thumb-expired.jpg",
  );

  await act(async () => {
    fireEvent.error(firstImg);
  });
  expect(resolveUrl).toHaveBeenCalledExactlyOnceWith({
    src: "https://oss.example.com/thumb-expired.jpg",
    action: "thumbnail",
  });
  expect(onError).not.toHaveBeenCalled();

  const refreshedImg = screen.getByRole("button");
  expect(refreshedImg.getAttribute("src")).toBe(
    "https://oss.example.com/thumb-refreshed.jpg",
  );
  fireEvent.load(refreshedImg);
  expect(onLoad).toHaveBeenCalledOnce();

  // When retry also fails on a fresh cycle, falls through once to fallbackSrc and then error state.
  const failingResolve = vi.fn().mockResolvedValue("https://oss.example.com/bad-2.jpg");
  view.rerender(
    <Image
      src="https://oss.example.com/bad-1.jpg"
      fallbackSrc="https://oss.example.com/fallback.jpg"
      alt="Contract"
      error="Load failed"
      resolveUrl={failingResolve}
      onLoad={onLoad}
      onError={onError}
    />,
  );
  await act(async () => {
    fireEvent.error(screen.getByRole("button"));
  });
  expect(failingResolve).toHaveBeenCalledTimes(1);
  const retriedImg = screen.getByRole("button");
  expect(retriedImg.getAttribute("src")).toBe("https://oss.example.com/bad-2.jpg");
  fireEvent.error(retriedImg);
  expect(failingResolve).toHaveBeenCalledTimes(1);
  const fallbackImg = screen.getByRole("button");
  expect(fallbackImg.getAttribute("src")).toBe(
    "https://oss.example.com/fallback.jpg",
  );
  fireEvent.error(fallbackImg);
  expect(screen.getByText("Load failed")).toBeTruthy();
  expect(onError).toHaveBeenCalledTimes(2);
});

it("resolves missing thumbnail src on mount or via IntersectionObserver when lazy, and handles empty resolution", async () => {
  let intersectionCallback:
    | ((entries: Array<{ isIntersecting: boolean; intersectionRatio: number }>) => void)
    | undefined;
  const disconnect = vi.fn();
  class MockIO {
    constructor(
      cb: (entries: Array<{ isIntersecting: boolean; intersectionRatio: number }>) => void,
    ) {
      intersectionCallback = cb;
    }
    observe = vi.fn();
    disconnect = disconnect;
  }
  vi.stubGlobal("IntersectionObserver", MockIO);

  const task = deferred<string | undefined>();
  const resolveUrl = vi.fn(() => task.promise);
  const view = render(
    <Image
      lazy
      alt="Private asset"
      placeholder={<span>Loading key</span>}
      resolveUrl={resolveUrl}
    />,
  );
  expect(screen.getByText("Loading key")).toBeTruthy();
  expect(resolveUrl).not.toHaveBeenCalled();

  act(() => {
    intersectionCallback?.([{ isIntersecting: true, intersectionRatio: 1 }]);
  });
  expect(disconnect).toHaveBeenCalledOnce();
  expect(resolveUrl).toHaveBeenCalledExactlyOnceWith({
    src: undefined,
    action: "thumbnail",
  });

  await act(async () => {
    task.resolve("https://oss.example.com/lazy-thumb.png");
  });
  const img = screen.getByRole("button");
  expect(img.getAttribute("src")).toBe("https://oss.example.com/lazy-thumb.png");
  fireEvent.load(img);
  expect(screen.queryByText("Loading key")).toBeNull();

  const onError = vi.fn();
  view.rerender(
    <Image
      alt="Broken key"
      error={<span>Missing key</span>}
      resolveUrl={() => undefined}
      onError={onError}
    />,
  );
  expect(screen.getByText("Missing key")).toBeTruthy();
  expect(onError).toHaveBeenCalledOnce();
});

it("locks toolbar download during async beforeDownload, supports takeover veto, and bridges standalone Image handlers", async () => {
  const downloads: string[] = [];
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      downloads.push(this.href);
    });
  try {
    const guardGate = deferred<boolean>();
    const resolveUrl = vi.fn(async ({ action }: { src?: string; action: string }) => {
      if (action === "thumbnail") return "https://oss.example.com/thumb.png";
      if (action === "preview") return "https://oss.example.com/preview-hd.png";
      return "https://oss.example.com/download-signed.png";
    });
    const beforeDownload = vi.fn(() => guardGate.promise);
    const onDownload = vi.fn();
    const previewOnDownload = vi.fn();

    render(
      <Image
        alt="Invoice"
        resolveUrl={resolveUrl}
        beforeDownload={beforeDownload}
        onDownload={onDownload}
        previewProps={{
          actionsLayout: ["download"],
          onDownload: previewOnDownload,
        }}
      />,
    );
    await act(async () => {});
    const thumb = screen.getByRole("button", { name: /Invoice/ });
    fireEvent.load(thumb);

    await act(async () => {
      fireEvent.click(thumb);
    });
    const stageImg = document.querySelector<HTMLImageElement>(
      "[data-image-preview-image]",
    )!;
    expect(stageImg.getAttribute("src")).toBe(
      "https://oss.example.com/preview-hd.png",
    );
    expect(resolveUrl).toHaveBeenCalledWith({
      src: "https://oss.example.com/thumb.png",
      action: "preview",
    });

    const downloadBtn = document.querySelector<HTMLButtonElement>(
      '[data-image-preview-action="download"]',
    )!;
    expect(downloadBtn.disabled).toBe(false);

    await act(async () => {
      fireEvent.click(downloadBtn);
    });
    expect(resolveUrl).toHaveBeenCalledWith({
      src: "https://oss.example.com/preview-hd.png",
      action: "download",
    });
    expect(downloadBtn.disabled).toBe(true);
    // Duplicate click while locked is ignored
    fireEvent.click(downloadBtn);
    expect(beforeDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://oss.example.com/download-signed.png",
    });

    // Vetoing with false aborts built-in <a> download and skips onDownload
    await act(async () => {
      guardGate.resolve(false);
    });
    expect(downloadBtn.disabled).toBe(false);
    expect(downloads).toEqual([]);
    expect(onDownload).not.toHaveBeenCalled();
    expect(previewOnDownload).not.toHaveBeenCalled();

    // Approving triggers <a> download and emits both onDownload callbacks
    beforeDownload.mockResolvedValueOnce(true);
    await act(async () => {
      fireEvent.click(downloadBtn);
    });
    expect(downloads).toEqual(["https://oss.example.com/download-signed.png"]);
    expect(onDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://oss.example.com/download-signed.png",
    });
    expect(previewOnDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://oss.example.com/download-signed.png",
    });
  } finally {
    clickSpy.mockRestore();
  }
});

it("retries ImagePreview stage image once via resolveUrl on error", async () => {
  const resolveUrl = vi
    .fn()
    .mockResolvedValueOnce("https://oss.example.com/preview-v1.png")
    .mockResolvedValueOnce("https://oss.example.com/preview-v2.png");

  render(<ImagePreview open src="https://oss.example.com/raw.png" resolveUrl={resolveUrl} />);
  await act(async () => {});
  expect(resolveUrl).toHaveBeenNthCalledWith(1, {
    src: "https://oss.example.com/raw.png",
    action: "preview",
  });
  const img = document.querySelector<HTMLImageElement>("[data-image-preview-image]")!;
  expect(img.getAttribute("src")).toBe("https://oss.example.com/preview-v1.png");

  await act(async () => {
    fireEvent.error(img);
  });
  expect(resolveUrl).toHaveBeenCalledTimes(2);
  expect(resolveUrl).toHaveBeenLastCalledWith({
    src: "https://oss.example.com/preview-v1.png",
    action: "preview",
  });
  expect(img.getAttribute("src")).toBe("https://oss.example.com/preview-v2.png");

  // Second error does not trigger a third resolveUrl call
  await act(async () => {
    fireEvent.error(img);
  });
  expect(resolveUrl).toHaveBeenCalledTimes(2);
});

it("retains resolved preview URLs across close and reopen in ImagePreview and ImagePreviewGroup, retrying on 403 expiration", async () => {
  const singleResolve = vi
    .fn()
    .mockResolvedValueOnce("https://oss.example.com/single-v1.png")
    .mockResolvedValueOnce("https://oss.example.com/single-v2.png");

  const singleView = render(
    <ImagePreview
      open
      src="https://oss.example.com/single-raw.png"
      resolveUrl={singleResolve}
    />,
  );
  await act(async () => {});
  expect(singleResolve).toHaveBeenCalledTimes(1);
  expect(
    document.querySelector("[data-image-preview-image]")?.getAttribute("src"),
  ).toBe("https://oss.example.com/single-v1.png");

  // Close and reopen with unchanged src & resolveUrl -> 0 extra resolveUrl calls
  singleView.rerender(
    <ImagePreview
      open={false}
      src="https://oss.example.com/single-raw.png"
      resolveUrl={singleResolve}
    />,
  );
  singleView.rerender(
    <ImagePreview
      open
      src="https://oss.example.com/single-raw.png"
      resolveUrl={singleResolve}
    />,
  );
  await act(async () => {});
  expect(singleResolve).toHaveBeenCalledTimes(1);
  const reopenedSingleImg = document.querySelector<HTMLImageElement>(
    "[data-image-preview-image]",
  )!;
  expect(reopenedSingleImg.getAttribute("src")).toBe(
    "https://oss.example.com/single-v1.png",
  );

  // Subsequent 403 expiration after reopen triggers 1 single retry
  await act(async () => {
    fireEvent.error(reopenedSingleImg);
  });
  expect(singleResolve).toHaveBeenCalledTimes(2);
  expect(singleResolve).toHaveBeenLastCalledWith({
    src: "https://oss.example.com/single-v1.png",
    action: "preview",
  });
  expect(reopenedSingleImg.getAttribute("src")).toBe(
    "https://oss.example.com/single-v2.png",
  );
  singleView.unmount();

  // ImagePreviewGroup also retains per-slide resolvedUrls across close and reopen
  const groupResolve = vi
    .fn()
    .mockResolvedValueOnce("https://oss.example.com/group-0-v1.png")
    .mockResolvedValueOnce("https://oss.example.com/group-0-v2.png");
  const groupImages = ["https://oss.example.com/raw-0.png"];
  const groupView = render(
    <ImagePreviewGroup
      open
      images={groupImages}
      resolveUrl={groupResolve}
    />,
  );
  await act(async () => {});
  expect(groupResolve).toHaveBeenCalledTimes(1);

  groupView.rerender(
    <ImagePreviewGroup
      open={false}
      images={groupImages}
      resolveUrl={groupResolve}
    />,
  );
  groupView.rerender(
    <ImagePreviewGroup
      open
      images={groupImages}
      resolveUrl={groupResolve}
    />,
  );
  await act(async () => {});
  expect(groupResolve).toHaveBeenCalledTimes(1);

  await act(async () => {
    fireEvent.error(
      document.querySelector<HTMLImageElement>("[data-image-preview-image]")!,
    );
  });
  expect(groupResolve).toHaveBeenCalledTimes(2);
  expect(groupResolve).toHaveBeenLastCalledWith({
    src: "https://oss.example.com/group-0-v1.png",
    index: 0,
    action: "preview",
  });
  expect(
    document.querySelector("[data-image-preview-image]")?.getAttribute("src"),
  ).toBe("https://oss.example.com/group-0-v2.png");
});

it("passes { url, index } to ImagePreviewGroup slots and prioritizes child Image handlers over group handlers", async () => {
  const downloads: string[] = [];
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      downloads.push(this.href);
    });
  try {
    const childResolve = vi.fn(async ({ action }: { src?: string; action: string }) =>
      action === "download"
        ? "https://oss.example.com/child-0-dl.png"
        : "https://oss.example.com/child-0-preview.png",
    );
    const groupResolve = vi.fn(
      async ({ index, action }: { src?: string; index: number; action: string }) =>
        `https://oss.example.com/group-${index}-${action}.png`,
    );
    const childOnDownload = vi.fn();
    const groupOnDownload = vi.fn();
    const slotInfo = vi.fn();
    const groupRef = createRef<ImagePreviewGroupInstance>();

    render(
      <ImagePreviewGroup
        ref={groupRef}
        actionsLayout={["download"]}
        resolveUrl={groupResolve}
        onDownload={groupOnDownload}
        actions={(info) => {
          slotInfo("actions", info);
          return <span data-testid="slot-index">{info.index}</span>;
        }}
        extra={(info) => {
          slotInfo("extra", info);
          return <span data-testid="slot-url">{info.url}</span>;
        }}
      >
        <Image
          src="https://oss.example.com/thumb-0.png"
          alt="First"
          resolveUrl={childResolve}
          onDownload={childOnDownload}
        />
        <Image src="https://oss.example.com/thumb-1.png" alt="Second" />
      </ImagePreviewGroup>,
    );

    await act(async () => {
      fireEvent.click(screen.getByAltText("First"));
    });
    expect(childResolve).toHaveBeenCalledWith({
      src: "https://oss.example.com/thumb-0.png",
      action: "preview",
    });
    expect(screen.getByTestId("slot-index").textContent).toBe("0");
    expect(screen.getByTestId("slot-url").textContent).toBe(
      "https://oss.example.com/child-0-preview.png",
    );

    const downloadBtn = document.querySelector<HTMLButtonElement>(
      '[data-image-preview-action="download"]',
    )!;
    await act(async () => {
      fireEvent.click(downloadBtn);
    });
    expect(childResolve).toHaveBeenLastCalledWith({
      src: "https://oss.example.com/child-0-preview.png",
      action: "download",
    });
    expect(childOnDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://oss.example.com/child-0-dl.png",
    });
    expect(groupOnDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://oss.example.com/child-0-dl.png",
      index: 0,
    });

    // Switch to slide 1 (no child resolveUrl -> falls back to groupResolve)
    await act(async () => {
      groupRef.current!.next();
    });
    expect(groupResolve).toHaveBeenCalledWith({
      src: "https://oss.example.com/thumb-1.png",
      index: 1,
      action: "preview",
    });
    expect(screen.getByTestId("slot-index").textContent).toBe("1");
    expect(screen.getByTestId("slot-url").textContent).toBe(
      "https://oss.example.com/group-1-preview.png",
    );

    // 403 error on slide 1 retries once via groupResolve
    groupResolve.mockResolvedValueOnce("https://oss.example.com/group-1-refreshed.png");
    const slideImages = document.querySelectorAll<HTMLImageElement>(
      "[data-image-preview-image]",
    );
    await act(async () => {
      fireEvent.error(slideImages[1]!);
    });
    expect(groupResolve).toHaveBeenLastCalledWith({
      src: "https://oss.example.com/group-1-preview.png",
      index: 1,
      action: "preview",
    });
    expect(screen.getByTestId("slot-url").textContent).toBe(
      "https://oss.example.com/group-1-refreshed.png",
    );

    await act(async () => {
      fireEvent.click(downloadBtn);
    });
    expect(groupResolve).toHaveBeenLastCalledWith({
      src: "https://oss.example.com/group-1-refreshed.png",
      index: 1,
      action: "download",
    });
    expect(groupOnDownload).toHaveBeenLastCalledWith({
      url: "https://oss.example.com/group-1-download.png",
      index: 1,
    });
    expect(downloads).toEqual([
      "https://oss.example.com/child-0-dl.png",
      "https://oss.example.com/group-1-download.png",
    ]);
  } finally {
    clickSpy.mockRestore();
  }
});

it("adapts index 0 for single-image previewImage and passes slide index for multi-image previewImage", async () => {
  const downloads: string[] = [];
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      downloads.push(this.href);
    });
  try {
    const resolveUrl = vi.fn(
      ({ index, action }: { src?: string; index: number; action: string }) =>
        `https://oss.example.com/imperative-${index}-${action}.png`,
    );
    const beforeDownload = vi.fn(() => true);
    const onDownload = vi.fn();

    await act(async () => {
      previewImage({
        src: "https://oss.example.com/single.png",
        actionsLayout: ["download"],
        resolveUrl,
        beforeDownload,
        onDownload,
      });
    });
    expect(resolveUrl).toHaveBeenCalledWith({
      src: "https://oss.example.com/single.png",
      index: 0,
      action: "preview",
    });
    await act(async () => {
      fireEvent.click(
        document.querySelector('[data-image-preview-action="download"]')!,
      );
    });
    expect(resolveUrl).toHaveBeenLastCalledWith({
      src: "https://oss.example.com/imperative-0-preview.png",
      index: 0,
      action: "download",
    });
    expect(beforeDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://oss.example.com/imperative-0-download.png",
      index: 0,
    });
    expect(onDownload).toHaveBeenCalledExactlyOnceWith({
      url: "https://oss.example.com/imperative-0-download.png",
      index: 0,
    });
    expect(downloads).toEqual([
      "https://oss.example.com/imperative-0-download.png",
    ]);
  } finally {
    clickSpy.mockRestore();
  }
});
