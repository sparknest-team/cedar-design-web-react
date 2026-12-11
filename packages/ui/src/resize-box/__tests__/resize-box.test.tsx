import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { createPortal } from "react-dom";
import { ResizeBox } from "../index";
afterEach(cleanup);
it("maps physical edges and numeric keys to CSS dimensions without changing a controlled size", () => {
  const change = vi.fn();
  render(
    <ResizeBox
      component="article"
      directions={["left", "left", "bottom"]}
      width={120}
      style={{ height: 50 }}
      onWidthChange={change}
    />,
  );
  const [left, bottom] = screen.getAllByRole("spinbutton");
  fireEvent.keyDown(left, { key: "ArrowRight" });
  fireEvent.keyDown(left, { key: "PageUp" });
  expect(change.mock.calls).toEqual([[110], [170]]);
  expect(left.getAttribute("aria-valuenow")).toBe("120");
  fireEvent.keyDown(bottom, { key: "PageDown" });
  expect(bottom.getAttribute("aria-valuenow")).toBe("0");
  expect(screen.getByRole("article").style.height).toBe("0px");
});
it("reports native drag dimensions, cancels a removed handle, and restores the previous cursor", () => {
  const start = vi.fn(),
    moving = vi.fn(),
    end = vi.fn();
  const ui = (enabled: boolean) => (
    <ResizeBox
      style={{ width: 100, height: 20 }}
      directions={enabled ? ["right"] : []}
      onMovingStart={start}
      onMoving={moving}
      onMovingEnd={end}
    />
  );
  const view = render(ui(true));
  document.body.style.cursor = "help";
  fireEvent.mouseDown(screen.getByRole("spinbutton"), {
    button: 0,
    clientX: 5,
  });
  fireEvent.mouseMove(window, { clientX: 30 });
  expect(start).toHaveBeenCalledOnce();
  expect(moving.mock.calls[0][0]).toEqual({ width: 125, height: 20 });
  expect(document.body.style.cursor).toBe("col-resize");
  view.rerender(ui(false));
  expect(end).toHaveBeenCalledOnce();
  expect(document.body.style.cursor).toBe("help");
  fireEvent.mouseMove(window, { clientX: 60 });
  expect(moving).toHaveBeenCalledOnce();
  document.body.style.removeProperty("cursor");
});

it("measures a re-added handle afresh and preserves the user's padding until then", () => {
  let notify: ResizeObserverCallback;
  class Observer {
    constructor(callback: ResizeObserverCallback) { notify = callback; }
    unobserve() {}
    observe() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", Observer);
  try {
    const tree = (enabled: boolean) => (
      <ResizeBox component="article" directions={enabled ? ["top"] : []} style={{paddingTop: 3}}/>
    );
    const view = render(tree(true));
    const article = screen.getByRole("article");
    const measure = (height: number) => act(() => notify([
      { target: screen.getByRole("spinbutton"), contentRect: new DOMRect(0, 0, 100, height),
        borderBoxSize: [], contentBoxSize: [], devicePixelContentBoxSize: [] },
    ], Observer.prototype));
    measure(12);
    expect(article.style.paddingTop).toBe("12px");
    view.rerender(tree(false));
    expect(article.style.paddingTop).toBe("3px");
    view.rerender(tree(true));
    expect(article.style.paddingTop).toBe("3px");
    measure(7);
    expect(article.style.paddingTop).toBe("7px");
  } finally {
    vi.unstubAllGlobals();
  }
});

it("starts reporting movement only after the start callback returns", () => {
  const move = vi.fn(), finish = vi.fn();
  render(<ResizeBox width={100} onMoving={move} onMovingEnd={finish}
    onMovingStart={() => fireEvent.mouseMove(window, {clientX: 40})}/>);
  fireEvent.mouseDown(screen.getByRole("spinbutton"), {button: 0, clientX: 10});
  expect(move).not.toHaveBeenCalled();
  fireEvent.mouseMove(window, {clientX: 30});
  expect(move.mock.calls[0][0].width).toBe(120);
  fireEvent.mouseUp(window);
  expect(finish).toHaveBeenCalledOnce();
});

it("ignores an old move listener after its resize gesture is cancelled", () => {
  const move = vi.fn(), end = vi.fn();
  const listeners = vi.spyOn(window, "addEventListener");
  const box = (directions: ("right" | "left")[]) =>
    <ResizeBox directions={directions} width={100} onMoving={move} onMovingEnd={end}/>;
  try {
    const view = render(box(["right"]));
    fireEvent.mouseDown(screen.getByRole("spinbutton"), {button: 0, clientX: 10});
    const oldMove = listeners.mock.calls.filter(([name]) => name === "mousemove").at(-1)?.[1] as EventListener;
    expect(oldMove).toBeTypeOf("function");

    view.rerender(box([]));
    expect(end).toHaveBeenCalledOnce();
    view.rerender(box(["left"]));
    fireEvent.mouseDown(screen.getByRole("spinbutton"), {button: 0, clientX: 10});
    act(() => oldMove(new MouseEvent("mousemove", {clientX: 80})));
    expect(move).not.toHaveBeenCalled();
    fireEvent.mouseMove(window, {clientX: 30});
    expect(move.mock.calls[0]?.[0].width).toBe(80);
    fireEvent.mouseUp(window);
    expect(end).toHaveBeenCalledTimes(2);
  } finally {
    listeners.mockRestore();
  }
});

it("cancels the source window gesture if the mounted box is moved to another document", () => {
  const frame = document.createElement("iframe");
  const container = document.createElement("div");
  document.body.append(frame, container);
  const width = vi.fn(), end = vi.fn();
  const view = render(<ResizeBox width={100} onWidthChange={width} onMovingEnd={end}/>, {container});
  const handle = view.getByRole("spinbutton");
  try {
    fireEvent.mouseDown(handle, {button:0,clientX:10});
    expect(document.body.style.cursor).toBe("col-resize");
    frame.contentDocument!.body.append(container);
    fireEvent.mouseMove(window, {clientX:50});
    expect(width).not.toHaveBeenCalled();
    expect(end).toHaveBeenCalledOnce();
    expect(document.body.style.cursor).not.toBe("col-resize");
    fireEvent.mouseUp(window);
    expect(end).toHaveBeenCalledOnce();
    fireEvent.mouseDown(handle, {button:0,clientX:10});
    fireEvent.mouseMove(frame.contentWindow!, {clientX:35});
    expect(width).toHaveBeenCalledExactlyOnceWith(125);
    fireEvent.mouseUp(frame.contentWindow!);
    expect(end).toHaveBeenCalledTimes(2);
  } finally {
    view.unmount();
    container.remove();
    frame.remove();
  }
});

it("cancels a drag when the shadow host changes direction", async () => {
  const host = document.createElement("div");
  host.dir = "ltr";
  const container = document.createElement("div");
  host.attachShadow({mode: "open"}).appendChild(container);
  document.body.appendChild(host);
  const end = vi.fn(), move = vi.fn();
  try {
    const view = render(<ResizeBox width={80} onMovingEnd={end} onMoving={move}/>, {container});
    const handle = view.container.querySelector<HTMLElement>('[role="spinbutton"]')!;
    fireEvent.mouseDown(handle, {button: 0, clientX: 10});
    await act(async () => { host.dir = "rtl"; });
    expect(end).toHaveBeenCalledOnce();
    fireEvent.mouseMove(window, {clientX: 20});
    fireEvent.mouseUp(window);
    expect(move).not.toHaveBeenCalled();
    expect(end).toHaveBeenCalledOnce();
  } finally {
    host.remove();
  }
});

it("accepts presses on a custom grip but ignores its externally portaled control", () => {
  const onMovingStart = vi.fn(), onWidthChange = vi.fn();
  render(<ResizeBox width={100} onMovingStart={onMovingStart} onWidthChange={onWidthChange}
    resizeTrigger={() => <>
      <span>Resize grip</span>
      {createPortal(<button>External control</button>, document.body)}
    </>} />);
  fireEvent.mouseDown(screen.getByRole("button", {name: "External control"}), {clientX: 10});
  fireEvent.mouseMove(window, {clientX: 30});
  fireEvent.mouseUp(window);
  expect(onMovingStart).not.toHaveBeenCalled();
  expect(onWidthChange).not.toHaveBeenCalled();
  fireEvent.mouseDown(screen.getByText("Resize grip"), {clientX: 10});
  fireEvent.mouseMove(window, {clientX: 30});
  fireEvent.mouseUp(window);
  expect(onMovingStart).toHaveBeenCalledOnce();
  expect(onWidthChange).toHaveBeenCalledExactlyOnceWith(120);
});
