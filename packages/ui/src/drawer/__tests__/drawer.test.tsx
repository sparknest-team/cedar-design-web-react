import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Drawer, { type DrawerInstance, type DrawerProps } from "..";

afterEach(cleanup);

it.each([false, true])("applies consecutive instance commands with controlled=%s", controlled => {
  const ref = createRef<DrawerInstance>();
  const events: string[] = [];
  render(<Drawer ref={ref} defaultOpen open={controlled ? true : undefined}
    onConfirm={() => events.push("confirm")} onCancel={() => events.push("cancel")}
    onOpenChange={next => events.push(String(next))} />);
  act(() => {
    ref.current!.confirm();
    ref.current!.cancel();
    ref.current!.close();
  });
  expect(events).toEqual(controlled
    ? ["confirm", "false", "cancel", "false", "false"]
    : ["confirm", "false"]);
});

it("sizes the placement axis and keeps title association when the side changes", () => {
  const view = render(<Drawer open placement="left" width={320} title={<b>Filters</b>} />);
  const panel = screen.getByRole("dialog", {name:"Filters"});
  expect(panel.style.width).toBe("320px");
  expect(panel.style.left).toBe("0px");
  view.rerender(<Drawer open placement="bottom" height="38vh" title={<b>Filters</b>} />);
  expect(screen.getByRole("dialog", {name:"Filters"})).toBe(panel);
  expect(panel.style.width).toBe("");
  expect(panel.style.left).toBe("");
  expect(panel.style.height).toBe("38vh");
  expect(panel.style.bottom).toBe("0px");
  view.rerender(<Drawer open header={false} title={<b>Filters</b>} aria-label="Refine results"/>);
  expect(screen.getByRole("dialog", {name:"Refine results"}).hasAttribute("aria-labelledby")).toBe(false);
});

it("guards the native confirm event, serializes actions, and honors controlled visibility", async () => {
  const guard = vi.fn<NonNullable<DrawerProps["beforeClose"]>>(() => {});
  const calls: string[] = [];
  render(<Drawer open title="Review" confirmButtonText="Apply" beforeClose={guard}
    onConfirm={event => calls.push(event.type)} onOpenChange={open => calls.push(String(open))}/>);
  const panel = screen.getByRole("dialog");
  fireEvent.click(screen.getByRole("button", {name:"Apply"}));
  fireEvent.keyDown(panel, {key:"Escape"});
  expect(guard).toHaveBeenCalledTimes(1);
  expect(guard.mock.calls[0][2].event?.type).toBe("click");
  expect(panel.getAttribute("aria-busy")).toBe("true");
  await act(async () => guard.mock.calls[0][1]());
  expect(calls).toEqual(["click","false"]);
  expect(screen.getByRole("dialog")).toBe(panel);
});

it("requires a backdrop press and lets the instance retire a pending close", async () => {
  const ref = createRef<DrawerInstance>();
  const guard = vi.fn<NonNullable<DrawerProps["beforeClose"]>>(() => {});
  render(<Drawer ref={ref} defaultOpen title="Settings" beforeClose={guard}/>);
  const backdrop = document.querySelector(".c-drawer-overlay")!;
  fireEvent.pointerDown(screen.getByRole("dialog"));
  fireEvent.click(backdrop);
  expect(guard).not.toHaveBeenCalled();
  fireEvent.pointerDown(backdrop);
  fireEvent.click(backdrop);
  expect(guard.mock.calls[0][0]).toEqual({action:"close"});
  act(() => ref.current?.close());
  expect(guard.mock.calls[0][2].signal.aborted).toBe(true);
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

it("updates service placement in place and releases its host when closed, bypassing the guard", async ({onTestFinished}) => {
  Drawer.setPropsDefaults({placement:"left", width:360});
  onTestFinished(() => Drawer.setPropsDefaults({placement:undefined, width:undefined}));
  const before = document.body.children.length;
  const guard = vi.fn(() => false);
  const closed = vi.fn();
  let handle!: ReturnType<typeof Drawer.open>;
  await act(async () => {
    handle = Drawer.open({content: () => <input aria-label="Draft"/>, title: () => <b>Settings</b>,
      beforeClose: guard, onClosed: closed});
  });
  const panel = screen.getByRole("dialog", {name:"Settings"});
  expect(panel.style.width).toBe("360px");
  expect(panel.style.left).toBe("0px");
  const input = screen.getByRole("textbox") as HTMLInputElement;
  fireEvent.change(input, {target:{value:"Keep me"}});
  await act(async () => handle.update({placement:"top", height:280}));
  expect(screen.getByRole("dialog")).toBe(panel);
  expect(input.value).toBe("Keep me");
  expect(panel.style.height).toBe("280px");
  await act(async () => { handle.close(); handle.close(); });
  expect(guard).not.toHaveBeenCalled();
  expect(closed).toHaveBeenCalledOnce();
  expect(document.body.children.length).toBe(before);
});

it.each([false, true])("completes service dismissal when a confirm notification fails (async=%s)", async (asyncError) => {
  const failure = new Error("Notification failed");
  const report = vi.fn();
  vi.stubGlobal("reportError", report);
  const closed = vi.fn();
  let handle: ReturnType<typeof Drawer.open> | undefined;
  try {
    await act(async () => {
      handle = Drawer.open({
        title: "Dispatch", content: "Review the route", confirmButtonText: "Confirm dispatch",
        beforeClose: () => Promise.resolve(true), onClosed: closed,
        onConfirm() {
          if (asyncError) return Promise.reject(failure);
          throw failure;
        },
      });
    });
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Confirm dispatch" })));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(closed).toHaveBeenCalledOnce();
    expect(report).toHaveBeenCalledExactlyOnceWith(failure);
  } finally {
    await act(async () => handle?.close());
    vi.unstubAllGlobals();
  }
});

it("toggles c-drawer--flush modifier on component and service drawers", async () => {
  const view = render(<Drawer open popupContainer={false} title="Details">Rows</Drawer>);
  const panel = screen.getByRole("dialog");
  expect(panel.classList.contains("c-drawer--flush")).toBe(false);
  view.rerender(<Drawer open popupContainer={false} title="Details" flush>Rows</Drawer>);
  expect(panel.classList.contains("c-drawer--flush")).toBe(true);
  view.unmount();

  let handle: ReturnType<typeof Drawer.open> | undefined;
  try {
    await act(async () => {
      handle = Drawer.open({ title: "Service Flush", content: "Rows", flush: true });
    });
    expect(screen.getByRole("dialog").classList.contains("c-drawer--flush")).toBe(true);
    await act(async () => {
      handle?.update({ flush: false });
    });
    expect(screen.getByRole("dialog").classList.contains("c-drawer--flush")).toBe(false);
  } finally {
    await act(async () => handle?.close());
  }
});
