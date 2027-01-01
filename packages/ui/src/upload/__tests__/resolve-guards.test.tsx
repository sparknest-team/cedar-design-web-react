import { createRef } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Upload, { type UploadFileItem, type UploadInstance } from "../index";

afterEach(() => {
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

it("auto-resolves picture thumbnails for fileKey-only images, retries 403 once, and keeps video cover isolation", async () => {
  const keyOnlyImg: UploadFileItem = {
    uid: "k1",
    name: "scan.png",
    status: "success",
    percent: 100,
  };
  const expiredImg: UploadFileItem = {
    uid: "k2",
    name: "badge.jpg",
    thumbnailUrl: "https://oss.example.com/expired-thumb.jpg",
    status: "success",
    percent: 100,
  };
  const videoNoCover: UploadFileItem = {
    uid: "v1",
    name: "demo.mp4",
    url: "https://oss.example.com/demo.mp4",
    status: "success",
    percent: 100,
  };
  const videoWithCover: UploadFileItem = {
    uid: "v2",
    name: "intro.mp4",
    url: "https://oss.example.com/intro.mp4",
    thumbnailUrl: "https://oss.example.com/intro-cover.jpg",
    status: "success",
    percent: 100,
  };
  const pdfDoc: UploadFileItem = {
    uid: "d1",
    name: "report.pdf",
    status: "success",
    percent: 100,
  };
  const files = [keyOnlyImg, expiredImg, videoNoCover, videoWithCover, pdfDoc];
  const resolveUrl = vi.fn(async (file: UploadFileItem, { action }: { action: string }) => {
    if (file.uid === "k1" && action === "thumbnail") {
      return "https://oss.example.com/k1-thumb.png";
    }
    if (file.uid === "k2" && action === "thumbnail") {
      return "https://oss.example.com/k2-refreshed.jpg";
    }
    return `https://oss.example.com/${file.uid}-${action}`;
  });

  const view = render(
    <Upload listType="picture-card" value={files} resolveUrl={resolveUrl} />,
  );
  await act(async () => {});

  // Only keyOnlyImg auto-resolved on mount; controlled items were not mutated
  expect(keyOnlyImg.url).toBeUndefined();
  expect(keyOnlyImg.thumbnailUrl).toBeUndefined();
  expect(resolveUrl).toHaveBeenCalledExactlyOnceWith(keyOnlyImg, {
    action: "thumbnail",
  });

  const thumbs = view.container.querySelectorAll(".c-upload__thumb");
  expect(thumbs[0]!.querySelector("img")?.getAttribute("src")).toBe(
    "https://oss.example.com/k1-thumb.png",
  );
  expect(thumbs[1]!.querySelector("img")?.getAttribute("src")).toBe(
    "https://oss.example.com/expired-thumb.jpg",
  );
  // Video without cover does not render <img>, video with thumbnailUrl does
  expect(thumbs[2]!.querySelector("img")).toBeNull();
  expect(thumbs[3]!.querySelector("img")?.getAttribute("src")).toBe(
    "https://oss.example.com/intro-cover.jpg",
  );
  expect(thumbs[4]!.querySelector("img")).toBeNull();

  // Trigger 403 error on expiredImg thumbnail -> retries once via resolveUrl
  await act(async () => {
    fireEvent.error(thumbs[1]!.querySelector("img")!);
  });
  expect(resolveUrl).toHaveBeenCalledTimes(2);
  expect(resolveUrl).toHaveBeenLastCalledWith(expiredImg, {
    action: "thumbnail",
  });
  expect(thumbs[1]!.querySelector("img")?.getAttribute("src")).toBe(
    "https://oss.example.com/k2-refreshed.jpg",
  );
  await act(async () => {
    fireEvent.error(thumbs[1]!.querySelector("img")!);
  });
  expect(resolveUrl).toHaveBeenCalledTimes(2);

  // Opening image preview excludes both videos (even videoWithCover)
  await act(async () => {
    fireEvent.click(thumbs[0]!);
  });
  expect(
    document.querySelector('[class$="image-preview__indicator"]')?.textContent,
  ).toBe("1 / 2");

  // Previewing a non-image (.pdf) opens resolved URL in a new tab instead of mounting ImagePreviewGroup
  await act(async () => {
    fireEvent.click(document.querySelector("[data-image-preview-close]")!);
  });
  const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
  try {
    await act(async () => {
      fireEvent.click(thumbs[4]!);
    });
    expect(resolveUrl).toHaveBeenLastCalledWith(pdfDoc, {
      action: "preview",
    });
    expect(openSpy).toHaveBeenCalledExactlyOnceWith(
      "https://oss.example.com/d1-preview",
      "_blank",
      "noopener,noreferrer",
    );
    expect(document.querySelector("[data-image-preview-image]")).toBeNull();
  } finally {
    openSpy.mockRestore();
  }
});

it("guards async preview with beforePreview, exposes event.url to onPreview, and forwards previewProps & download hooks", async () => {
  const downloads: string[] = [];
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      downloads.push(this.href);
    });
  try {
    const first: UploadFileItem = {
      uid: "p1",
      name: "page-1.png",
      status: "success",
      percent: 100,
    };
    const second: UploadFileItem = {
      uid: "p2",
      name: "page-2.png",
      status: "success",
      percent: 100,
    };
    const uploading: UploadFileItem = {
      uid: "u1",
      name: "pending.png",
      status: "uploading",
      percent: 40,
    };
    const gate = deferred<boolean>();
    const counts = new Map<string, number>();
    const resolveUrl = vi.fn(
      async (file: UploadFileItem, { action }: { action: string }) => {
        const key = `${file.uid}:${action}`;
        const call = (counts.get(key) ?? 0) + 1;
        counts.set(key, call);
        return `https://oss.example.com/${file.uid}-${action}${call > 1 ? "-refreshed" : ""}.png`;
      },
    );
    const beforePreview = vi.fn(() => gate.promise);
    const beforeDownload = vi.fn(async () => true);
    const onPreview = vi.fn();
    const onDownload = vi.fn();
    const ref = createRef<UploadInstance>();

    const view = render(
      <Upload
        ref={ref}
        value={[first, second, uploading]}
        showDownloadButton
        resolveUrl={resolveUrl}
        beforePreview={beforePreview}
        beforeDownload={beforeDownload}
        onPreview={onPreview}
        onDownload={onDownload}
        previewProps={{ actionsLayout: ["download"], loop: true }}
      />,
    );

    // Ready items show preview & download buttons even without file.url; uploading item hides both
    const rows = view.container.querySelectorAll(".c-upload__item");
    expect(rows[0]!.querySelectorAll(".c-upload__action").length).toBeGreaterThanOrEqual(3);
    expect(rows[2]!.querySelector('button[aria-label="预览"]')).toBeNull();

    const previewButtons = screen.getAllByRole("button", { name: /预览|Preview/i });
    await act(async () => {
      fireEvent.click(previewButtons[0]!);
    });
    expect(view.container.querySelector(".c-upload")?.getAttribute("aria-busy")).toBe("true");
    // Duplicate click on same file while pending is ignored
    fireEvent.click(previewButtons[0]!);
    expect(resolveUrl).toHaveBeenCalledExactlyOnceWith(first, {
      action: "preview",
    });
    expect(beforePreview).toHaveBeenCalledExactlyOnceWith(first, {
      url: "https://oss.example.com/p1-preview.png",
    });

    // Vetoing beforePreview aborts viewer and skips onPreview
    await act(async () => {
      gate.resolve(false);
    });
    expect(view.container.querySelector(".c-upload")?.hasAttribute("aria-busy")).toBe(false);
    expect(onPreview).not.toHaveBeenCalled();
    expect(document.querySelector("[data-image-preview-stage]")).toBeNull();

    // Approving beforePreview reuses cached preview URL and opens ImagePreviewGroup without duplicate resolveUrl
    beforePreview.mockResolvedValueOnce(true);
    resolveUrl.mockClear();
    await act(async () => {
      fireEvent.click(previewButtons[0]!);
    });
    expect(resolveUrl).not.toHaveBeenCalled();
    expect(onPreview).toHaveBeenCalledOnce();
    expect(onPreview.mock.calls[0]![1].url).toBe(
      "https://oss.example.com/p1-preview.png",
    );
    const firstSlideImg = document.querySelector<HTMLImageElement>(
      "[data-image-preview-image]",
    )!;
    expect(firstSlideImg.getAttribute("src")).toBe(
      "https://oss.example.com/p1-preview.png",
    );

    // 403 error on pre-resolved slide 0 inside ImagePreviewGroup bypasses handed cache and refreshes
    await act(async () => {
      fireEvent.error(firstSlideImg);
    });
    expect(resolveUrl).toHaveBeenLastCalledWith(first, {
      action: "preview",
    });
    expect(
      document
        .querySelector<HTMLImageElement>("[data-image-preview-image]")
        ?.getAttribute("src"),
    ).toBe("https://oss.example.com/p1-preview-refreshed.png");

    // Navigate to slide 2 inside ImagePreviewGroup and trigger toolbar download
    await act(async () => {
      fireEvent.click(document.querySelector("[data-image-preview-arrow-right]")!);
    });
    expect(resolveUrl).toHaveBeenCalledWith(second, {
      action: "preview",
    });

    await act(async () => {
      fireEvent.click(
        document.querySelector('[data-image-preview-action="download"]')!,
      );
    });
    expect(resolveUrl).toHaveBeenLastCalledWith(second, {
      action: "download",
    });
    expect(beforeDownload).toHaveBeenCalledExactlyOnceWith(second, {
      url: "https://oss.example.com/p2-download.png",
    });
    expect(onDownload).toHaveBeenCalledExactlyOnceWith(second, {
      url: "https://oss.example.com/p2-download.png",
    });
    expect(downloads).toEqual(["https://oss.example.com/p2-download.png"]);

    // Closing and reopening preview for already-resolved image reuses cached preview URL (0 extra resolveUrl calls)
    act(() => {
      ref.current!.closePreview();
    });
    resolveUrl.mockClear();
    beforePreview.mockResolvedValueOnce(true);
    await act(async () => {
      fireEvent.click(previewButtons[1]!);
    });
    expect(resolveUrl).not.toHaveBeenCalled();
    expect(
      document
        .querySelector<HTMLImageElement>('[data-image-preview-image][src="https://oss.example.com/p2-preview.png"]'),
    ).not.toBeNull();

    // 403 expiration after reopen bypasses cache and updates cached URL
    await act(async () => {
      fireEvent.error(
        document.querySelector<HTMLImageElement>(
          '[data-image-preview-image][src="https://oss.example.com/p2-preview.png"]',
        )!,
      );
    });
    expect(resolveUrl).toHaveBeenCalledExactlyOnceWith(second, {
      action: "preview",
    });
    expect(
      document
        .querySelector<HTMLImageElement>(
          '[data-image-preview-image][src="https://oss.example.com/p2-preview-refreshed.png"]',
        ),
    ).not.toBeNull();
  } finally {
    clickSpy.mockRestore();
  }
});

it("manages row download locking, beforeDownload takeover veto, and native anchor onDownload analytics", async () => {
  const downloads: string[] = [];
  const clickSpy = vi
    .spyOn(HTMLAnchorElement.prototype, "click")
    .mockImplementation(function (this: HTMLAnchorElement) {
      downloads.push(this.href);
    });
  try {
    const doc: UploadFileItem = {
      uid: "doc-1",
      name: "statement.pdf",
      url: "https://oss.example.com/statement.pdf",
      status: "success",
      percent: 100,
    };
    const onDownload = vi.fn();

    // Unmanaged native <a> download emits onDownload when enabled
    const view = render(
      <Upload value={[doc]} showDownloadButton onDownload={onDownload} />,
    );
    const link = view.container.querySelector("a.c-upload__action")!;
    fireEvent.click(link);
    expect(onDownload).toHaveBeenCalledExactlyOnceWith(doc, {
      url: "https://oss.example.com/statement.pdf",
    });

    // Managed button download with async resolveUrl + beforeDownload
    onDownload.mockClear();
    const dlGate = deferred<boolean>();
    const resolveUrl = vi.fn(async () => "https://oss.example.com/signed-dl.pdf");
    const beforeDownload = vi.fn(() => dlGate.promise);

    view.rerender(
      <Upload
        value={[doc]}
        showDownloadButton
        resolveUrl={resolveUrl}
        beforeDownload={beforeDownload}
        onDownload={onDownload}
      />,
    );
    const btn = screen.getByRole("button", { name: /下载|Download/i }) as HTMLButtonElement;
    expect(btn.disabled).toBe(false);

    await act(async () => {
      fireEvent.click(btn);
    });
    expect(btn.disabled).toBe(true);
    fireEvent.click(btn);
    expect(resolveUrl).toHaveBeenCalledExactlyOnceWith(doc, {
      action: "download",
    });
    expect(beforeDownload).toHaveBeenCalledExactlyOnceWith(doc, {
      url: "https://oss.example.com/signed-dl.pdf",
    });

    // Custom Blob takeover returning false skips <a> download and skips onDownload
    await act(async () => {
      dlGate.resolve(false);
    });
    expect(btn.disabled).toBe(false);
    expect(downloads).toEqual([]);
    expect(onDownload).not.toHaveBeenCalled();

    // Returning true triggers <a> download and fires onDownload
    beforeDownload.mockResolvedValueOnce(true);
    await act(async () => {
      fireEvent.click(btn);
    });
    expect(downloads).toEqual(["https://oss.example.com/signed-dl.pdf"]);
    expect(onDownload).toHaveBeenCalledExactlyOnceWith(doc, {
      url: "https://oss.example.com/signed-dl.pdf",
    });
  } finally {
    clickSpy.mockRestore();
  }
});

it("probes extensionless ID-only items as images in picture/picture-card and falls back to placeholder on terminal error", async () => {
  const idPhoto: UploadFileItem = {
    uid: "id-1",
    name: "ID Front",
    status: "success",
    percent: 100,
  };
  const idBroken: UploadFileItem = {
    uid: "id-2",
    status: "success",
    percent: 100,
  };
  const resolveUrl = vi.fn(
    async (file: UploadFileItem, { action }: { action: string }) =>
      `https://api.example.com/stream?id=${file.uid}&mode=${action}`,
  );

  const view = render(
    <Upload
      listType="picture-card"
      value={[idPhoto, idBroken]}
      resolveUrl={resolveUrl}
    />,
  );
  await act(async () => {});

  expect(resolveUrl).toHaveBeenCalledWith(idPhoto, { action: "thumbnail" });
  expect(resolveUrl).toHaveBeenCalledWith(idBroken, { action: "thumbnail" });

  let thumbs = view.container.querySelectorAll(".c-upload__thumb");
  expect(thumbs[0]!.querySelector("img")?.getAttribute("src")).toBe(
    "https://api.example.com/stream?id=id-1&mode=thumbnail",
  );
  expect(thumbs[1]!.querySelector("img")?.getAttribute("src")).toBe(
    "https://api.example.com/stream?id=id-2&mode=thumbnail",
  );

  // Terminal error on extensionless idBroken falls back to <span>F</span> placeholder
  await act(async () => {
    fireEvent.error(thumbs[1]!.querySelector("img")!);
  });
  thumbs = view.container.querySelectorAll(".c-upload__thumb");
  expect(thumbs[1]!.querySelector("img")).toBeNull();
  expect(thumbs[1]!.querySelector("span")?.textContent).toBe("F");

  // Previewing valid extensionless idPhoto opens ImagePreviewGroup (and excludes failed idBroken!)
  await act(async () => {
    fireEvent.click(thumbs[0]!);
  });
  expect(
    document.querySelector("[data-image-preview-image]")?.getAttribute("src"),
  ).toBe("https://api.example.com/stream?id=id-1&mode=preview");
  expect(
    document.querySelectorAll("[data-image-preview-image]"),
  ).toHaveLength(1);

  // Also works identically in listType="picture"
  await act(async () => {
    fireEvent.click(document.querySelector("[data-image-preview-close]")!);
  });
  view.rerender(
    <Upload
      listType="picture"
      value={[{ uid: "id-3", status: "success", percent: 100 }]}
      resolveUrl={resolveUrl}
    />,
  );
  await act(async () => {});
  expect(
    view.container.querySelector(".c-upload__thumb img")?.getAttribute("src"),
  ).toBe("https://api.example.com/stream?id=id-3&mode=thumbnail");
});

it("respects file.isImage > component isImage > built-in inference across text and picture modes", async () => {
  const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
  try {
    const streamImg: UploadFileItem = {
      uid: "s1",
      name: "Attachment A",
      status: "success",
      percent: 100,
    };
    const explicitNonImg: UploadFileItem = {
      uid: "s2",
      name: "photo-named-report.png",
      isImage: false,
      status: "success",
      percent: 100,
    };
    const explicitImg: UploadFileItem = {
      uid: "s3",
      name: "raw.bin",
      isImage: true,
      status: "success",
      percent: 100,
    };
    const resolveUrl = vi.fn(
      async (file: UploadFileItem, { action }: { action: string }) =>
        `https://api.example.com/files/${file.uid}?action=${action}`,
    );

    // Component isImage={true} routes extensionless streamImg in listType="text" to ImagePreviewGroup,
    // while item-level explicitNonImg (file.isImage: false) overrides component isImage={true} and opens in new tab!
    const view = render(
      <Upload
        listType="text"
        isImage={true}
        value={[streamImg, explicitNonImg]}
        resolveUrl={resolveUrl}
      />,
    );
    const previewBtns = () =>
      screen.getAllByRole("button", { name: /预览|Preview/i });

    await act(async () => {
      fireEvent.click(previewBtns()[0]!);
    });
    expect(
      document.querySelector("[data-image-preview-image]")?.getAttribute("src"),
    ).toBe("https://api.example.com/files/s1?action=preview");
    expect(openSpy).not.toHaveBeenCalled();

    await act(async () => {
      fireEvent.click(document.querySelector("[data-image-preview-close]")!);
    });
    await act(async () => {
      fireEvent.click(previewBtns()[1]!);
    });
    expect(openSpy).toHaveBeenCalledExactlyOnceWith(
      "https://api.example.com/files/s2?action=preview",
      "_blank",
      "noopener,noreferrer",
    );
    expect(document.querySelector("[data-image-preview-image]")).toBeNull();

    // Predicate component isImage={(f) => ...} and item-level file.isImage: true override
    openSpy.mockClear();
    view.rerender(
      <Upload
        listType="picture-card"
        isImage={(f) => f.uid === "s1"}
        value={[streamImg, explicitNonImg, explicitImg]}
        resolveUrl={resolveUrl}
      />,
    );
    await act(async () => {});
    const thumbs = view.container.querySelectorAll(".c-upload__thumb");
    // streamImg (predicate true) and explicitImg (file.isImage: true) render <img>; explicitNonImg (file.isImage: false) does not
    expect(thumbs[0]!.querySelector("img")).not.toBeNull();
    expect(thumbs[1]!.querySelector("img")).toBeNull();
    expect(thumbs[2]!.querySelector("img")).not.toBeNull();
  } finally {
    openSpy.mockRestore();
  }
});
