import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { createPortal } from "react-dom";
import { ConfigProvider } from "../../config-provider";
import { Split } from "../index";
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
function measure(width = 400, height = 200) {
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(width);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(
    height,
  );
}
it("preserves percentage and pixel output modes while clipping the accessible range", () => {
  measure();
  const change = vi.fn();
  const v = render(
    <Split
      ariaLabel=" Column size "
      defaultSize="25%"
      min="60px"
      max=".75"
      onSizeChange={change}
    />,
  );
  const handle = screen.getByRole("separator", { name: "Column size" });
  expect(handle.getAttribute("aria-valuemin")).toBe("15");
  fireEvent.keyDown(handle, { key: "End" });
  expect(change).toHaveBeenLastCalledWith(0.75);
  fireEvent.keyDown(handle, { key: "Home" });
  expect(change).toHaveBeenLastCalledWith(0.15);
  v.rerender(<Split size="80px" dir="rtl" onSizeChange={change} />);
  fireEvent.keyDown(handle, { key: "ArrowLeft", shiftKey: true });
  expect(change).toHaveBeenLastCalledWith("130px");
  expect(handle.getAttribute("aria-valuenow")).toBe("20");
});
it("requests corrections for invalid inputs and lets the minimum win reversed bounds", () => {
  measure();
  const change = vi.fn();
  const v = render(
    <Split size={NaN} min="100px" max="50px" onSizeChange={change} />,
  );
  expect(change.mock.calls).toEqual([[0.25]]);
  const h = screen.getByRole("separator");
  expect(h.getAttribute("aria-valuemax")).toBe("25");
  expect(h.getAttribute("aria-valuenow")).toBe("25");
  v.rerender(
    <Split size="500px" orientation="vertical" onSizeChange={change} />,
  );
  expect(change).toHaveBeenLastCalledWith("200px");
  expect(h.getAttribute("aria-orientation")).toBe("horizontal");
});
it("cancels the active drag exactly once when disabled or when the inherited direction changes", async () => {
  measure();
  const end = vi.fn(),
    moving = vi.fn(),
    start = vi.fn();
  const ui = (disabled = false) => (
    <Split
      disabled={disabled}
      onMoveStart={start}
      onMoving={moving}
      onMoveEnd={end}
    />
  );
  const view = render(ui());
  fireEvent.mouseDown(screen.getByRole("separator"), { clientX: 50 });
  fireEvent.mouseMove(window, { clientX: 90 });
  expect(moving).toHaveBeenCalledOnce();
  expect(screen.getByRole("separator").getAttribute("aria-valuenow")).toBe(
    "60",
  );
  await act(async () => {
    view.container.dir = "rtl";
  });
  expect(end).toHaveBeenCalledOnce();
  fireEvent.mouseUp(window);
  expect(end).toHaveBeenCalledOnce();
  fireEvent.mouseDown(screen.getByRole("separator"));
  view.rerender(ui(true));
  expect(end).toHaveBeenCalledTimes(2);
  expect(screen.queryByRole("separator")).toBeNull();
  expect(document.body.style.cursor).toBe("");
});
it("skips unmeasured drags and keyboard requests without sending lifecycle callbacks", () => {
  measure(0, 0);
  const start = vi.fn(),
    end = vi.fn(),
    change = vi.fn();
  render(<Split onMoveStart={start} onMoveEnd={end} onSizeChange={change} />);
  const h = screen.getByRole("separator");
  fireEvent.mouseDown(h);
  fireEvent.mouseUp(window);
  fireEvent.keyDown(h, { key: "End" });
  expect([start, end, change].map((fn) => fn.mock.calls.length)).toEqual([
    0, 0, 0,
  ]);
});
it("remeasures the new axis and preserves both panes when the separator is disabled", () => {
  measure();
  const change = vi.fn();
  const ui = (vertical: boolean, disabled: boolean) => (
    <Split
      size="150px"
      orientation={vertical ? "vertical" : "horizontal"}
      disabled={disabled}
      first={<input aria-label="Draft" />}
      second={<p>Summary</p>}
      onSizeChange={change}
    />
  );
  const v = render(ui(false, false));
  const draft = screen.getByRole("textbox");
  expect(screen.getByRole("separator").getAttribute("aria-valuenow")).toBe(
    "37.5",
  );
  v.rerender(ui(true, false));
  const h = screen.getByRole("separator");
  expect(h.getAttribute("aria-valuenow")).toBe("75");
  fireEvent.keyDown(h, { key: "ArrowRight" });
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(h, { key: "ArrowDown" });
  expect(change).toHaveBeenCalledWith("160px");
  v.rerender(ui(true, true));
  expect(screen.getByRole("textbox")).toBe(draft);
  expect(screen.queryByRole("separator")).toBeNull();
});

it("follows the shadow host direction for keyboard resizing and cancels an active drag on reversal", async () => {
  measure();
  const host = document.createElement("div");
  host.dir = "rtl";
  document.body.append(host);
  const mount = document.createElement("div");
  host.attachShadow({ mode: "open" }).append(mount);
  const change = vi.fn(), end = vi.fn();
  const view = render(<Split defaultSize="100px" onSizeChange={change} onMoveEnd={end} />, { container: mount });
  try {
    const handle = view.getByRole("separator");
    fireEvent.keyDown(handle, { key: "ArrowLeft" });
    expect(change).toHaveBeenLastCalledWith("110px");
    fireEvent.mouseDown(handle, { clientX: 60 });
    fireEvent.mouseMove(window, { clientX: 50 });
    expect(change).toHaveBeenLastCalledWith("120px");
    await act(async () => { host.dir = "ltr"; });
    fireEvent.mouseMove(window, { clientX: 40 });
    fireEvent.mouseUp(window);
    expect(change).toHaveBeenCalledTimes(2);
    expect(end).toHaveBeenCalledOnce();
    expect(document.body.style.cursor).toBe("");
  } finally {
    view.unmount();
    host.remove();
  }
});

it.each(["keyboard", "drag"])("refreshes the measured range and handle thickness on %s input", (source) => {
  let width = 400, grip = 8;
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockImplementation(() => width);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(() => new DOMRect(0, 0, grip, 20));
  const view = render(<Split size="100px" />);
  const handle = screen.getByRole("separator");
  expect(handle.getAttribute("aria-valuenow")).toBe("25");
  width = 200;
  grip = 12;
  if (source === "keyboard") fireEvent.keyDown(handle, { key: "End" });
  else fireEvent.mouseDown(handle);
  expect(handle.getAttribute("aria-valuenow")).toBe("50");
  expect(view.container.querySelector<HTMLElement>(".c-split-pane-first")?.style.flexBasis).toBe("calc(94px)");
});

it("uses the provider across a portal and keeps a drag when an explicit direction still wins", () => {
  measure();
  const change = vi.fn(), end = vi.fn();
  const ui = (provider: "rtl" | "ltr", dir?: "ltr") => <ConfigProvider dir={provider}>
    {createPortal(<Split dir={dir} size="100px" onSizeChange={change} onMoveEnd={end} />, document.body)}
  </ConfigProvider>;
  const view = render(ui("rtl"));
  const handle = screen.getByRole("separator");
  fireEvent.keyDown(handle, { key: "ArrowLeft" });
  expect(change).toHaveBeenLastCalledWith("110px");
  fireEvent.mouseDown(handle);
  view.rerender(ui("ltr"));
  expect(end).toHaveBeenCalledOnce();
  view.rerender(ui("ltr", "ltr"));
  fireEvent.mouseDown(handle);
  view.rerender(ui("rtl", "ltr"));
  expect(end).toHaveBeenCalledOnce();
  fireEvent.mouseMove(window, { clientX: 10 });
  expect(change).toHaveBeenLastCalledWith("110px");
  fireEvent.mouseUp(window);
  expect(end).toHaveBeenCalledTimes(2);
});

it("preserves the separator while updating the pane and handle prefixes", () => {
  const tree = (prefixCls: string) => <ConfigProvider prefixCls={prefixCls}>
    <Split first="Outline" second="Chapter" />
  </ConfigProvider>;
  const view = render(tree("chapter"));
  const handle = screen.getByRole("separator");
  expect(handle.classList.contains("chapter-split-trigger")).toBe(true);
  view.rerender(tree("editor"));
  expect(handle.classList.contains("editor-split-trigger")).toBe(true);
  expect(view.container.querySelector(".editor-split-pane-first")?.textContent).toBe("Outline");
  expect(view.container.querySelector(".editor-split-pane-second")?.textContent).toBe("Chapter");
});

it("ignores pointer events from a trigger slot rendered into an external portal", () => {
  measure();
  const start = vi.fn(), moving = vi.fn();
  render(<Split onMoveStart={start} onMoving={moving} resizeTrigger={<>
    <span>Grip</span>
    {createPortal(<button>Open elsewhere</button>, document.body)}
  </>} />);
  fireEvent.mouseDown(screen.getByRole("button", { name: "Open elsewhere" }), { clientX: 20 });
  fireEvent.mouseMove(window, { clientX: 30 });
  fireEvent.mouseUp(window);
  expect(start).not.toHaveBeenCalled();
  expect(moving).not.toHaveBeenCalled();

  fireEvent.mouseDown(screen.getByText("Grip"), { clientX: 20 });
  fireEvent.mouseMove(window, { clientX: 30 });
  fireEvent.mouseUp(window);
  expect(start).toHaveBeenCalledOnce();
  expect(moving).toHaveBeenCalledOnce();
});
