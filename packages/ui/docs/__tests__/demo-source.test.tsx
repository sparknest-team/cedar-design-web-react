import { DemoSource, DemoWorkspace } from "@sparknest/ui-doc-preview-react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";

const hydrated: Array<{ root: Root; container: HTMLElement }> = [];

afterEach(() => {
  cleanup();
  for (const { root, container } of hydrated.splice(0)) {
    act(() => root.unmount());
    container.remove();
  }
  window.history.replaceState(null, "", "/");
  document.documentElement.removeAttribute("dir");
  vi.unstubAllGlobals();
});

function copyButton(label: string) {
  return screen.getByRole("button", { name: label });
}

function pendingWrite() {
  let resolve!: () => void;
  let reject!: (error: Error) => void;
  const promise = new Promise<void>((done, fail) => {
    resolve = done;
    reject = fail;
  });
  return { promise, resolve, reject };
}

const file = "/src/A.en-US.tsx";
const example = "export default function Demo() { return null; }";

function workspace() {
  return (
    <DemoWorkspace files={{ [file]: example }} loadModules={async () => ({})} wrapDemo={(demo) => demo}>
      <DemoSource source={example} sourcePath={file} locale="en-US" collapsible />
    </DemoWorkspace>
  );
}

function hydrate(container: HTMLElement, view: ReactNode, onRecoverableError: (error: unknown) => void) {
  document.body.appendChild(container);
  act(() => {
    const root = hydrateRoot(container, view, { onRecoverableError });
    hydrated.push({ root, container });
  });
}

it("hydrates the example links and preserves the browser query and reading direction", () => {
  const onRecoverableError = vi.fn();
  const view = workspace();
  const server = renderToString(view);
  const container = document.createElement("div");
  container.innerHTML = server;
  expect(container.querySelector("a")?.getAttribute("href")).toMatch(/^\?demo=/);
  window.history.replaceState(null, "", "/preview/en-US/components/button/?appearance=compact#examples");
  document.documentElement.dir = "rtl";
  hydrate(container, view, onRecoverableError);

  const link = screen.getByRole<HTMLAnchorElement>("link", { name: "Edit online" });
  const url = new URL(link.href);
  expect(url.pathname).toBe("/preview/en-US/components/button/");
  expect(url.hash).toBe("");
  expect(Object.fromEntries(url.searchParams)).toEqual({
    appearance: "compact", demo: file, mode: "edit", dir: "rtl",
  });
  expect(onRecoverableError).not.toHaveBeenCalled();
});

it("opens a direct editor link after hydration without replacing mismatched server markup", async () => {
  const onRecoverableError = vi.fn();
  const view = workspace();
  const container = document.createElement("div");
  container.innerHTML = renderToString(view);
  const query = new URLSearchParams({ demo: file, mode: "edit", dir: "rtl" });
  window.history.replaceState(null, "", "/preview/en-US/components/button/?" + query);
  hydrate(container, view, onRecoverableError);

  const editor = await screen.findByRole<HTMLTextAreaElement>("textbox", { name: "A.en-US.tsx" });
  expect(editor.value).toBe(example);
  expect(editor.closest(".ds-pg")?.querySelector(".ds-pg-preview-host")?.getAttribute("dir")).toBe("rtl");
  expect(onRecoverableError).not.toHaveBeenCalled();
});

it("keeps success from the most recent copy when an older write fails", async () => {
  const first = pendingWrite();
  const second = pendingWrite();
  const writeText = vi.fn().mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const source = 'export default function Demo() { return <button>Save</button>; }\n';
  render(<DemoSource source={source} locale="en-US" collapsible />);
  fireEvent.click(copyButton("Copy source"));
  fireEvent.click(copyButton("Copy source"));
  await act(async () => { second.resolve(); });
  expect(screen.getByRole("status").textContent).toBe("Copied");
  await act(async () => { first.reject(new Error("Clipboard unavailable")); });
  expect(writeText.mock.calls).toEqual([[source], [source]]);
  expect(screen.getByRole("status").textContent).toBe("Copied");
  expect(screen.queryByRole("textbox")).toBeNull();
});

it("opens manual copy for the current language only and selects exactly its source", async () => {
  const first = pendingWrite();
  const second = pendingWrite();
  const writeText = vi.fn().mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const en = 'export default function Demo() { return <button>Save</button>; }\n';
  const zh = 'export default function Demo() { return <button>保存</button>; }\n';
  const view = render(<DemoSource source={en} locale="en-US" collapsible />);
  fireEvent.click(copyButton("Copy source"));
  view.rerender(<DemoSource source={zh} locale="zh-CN" collapsible />);
  await act(async () => { first.reject(new Error("Clipboard unavailable")); });
  expect(copyButton("查看源码").getAttribute("aria-expanded")).toBe("false");
  expect(screen.queryByRole("textbox")).toBeNull();

  fireEvent.click(copyButton("复制源码"));
  await act(async () => { second.reject(new Error("Clipboard unavailable")); });
  const manual = screen.getByRole<HTMLTextAreaElement>("textbox", {name: "复制源码"});
  expect(writeText.mock.calls).toEqual([[en], [zh]]);
  expect(manual.value).toBe(zh);
  expect(document.activeElement).toBe(manual);
  expect([manual.selectionStart, manual.selectionEnd]).toEqual([0, zh.length]);
});

it("displays authored Resolver source while copying standalone imports from copyFiles", async () => {
  const standalone = 'import { Link as CLink } from "@cedar-design/ui-react/link";\n' + example;
  const writeText = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  const { container } = render(
    <DemoWorkspace
      files={{ [file]: example }}
      copyFiles={{ [file]: standalone }}
      loadModules={async () => ({})}
      wrapDemo={(demo) => demo}
    >
      <DemoSource source={example} sourcePath={file} locale="en-US" collapsible />
    </DemoWorkspace>,
  );
  fireEvent.click(copyButton("View source"));
  expect(container.querySelector("code")?.textContent).toBe(example);
  fireEvent.click(copyButton("Copy source"));
  await act(async () => {});
  expect(writeText).toHaveBeenCalledWith(standalone);
});
