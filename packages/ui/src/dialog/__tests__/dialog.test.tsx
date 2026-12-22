import { createPortal, flushSync } from "react-dom";
import { ConfigProvider } from "../../config-provider";
import { Activity, createRef, useState } from "react";
import type { DialogBeforeClose, DialogInstance } from "..";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Dialog from "..";
import Drawer from "../../drawer";

afterEach(cleanup);

it.each([["Dialog", Dialog], ["Drawer", Drawer]] as const)(
  "%s keeps unchecked radio focus inside the layer in either Tab direction",
  async (_, Layer) => {
    const options = { closable: false, footer: false };
    const on = (leading: boolean) => {
      const radioGroup = <div key="group">
        <label><input type="radio" name="contact" />Email</label>
        <label><input type="radio" name="contact" />Phone</label>
        <label><input type="radio" name="contact" disabled />Unavailable</label>
      </div>;
      const action = <button key="action">Action</button>;
      return <Layer open {...options} aria-label="Contact options">
        {leading ? [radioGroup, action] : [action, radioGroup]}
      </Layer>;
    };
    const view = render(on(false));
    const panel = screen.getByRole("dialog", { name: "Contact options" });
    await waitFor(() => expect(document.activeElement).toBe(panel));
    const action = screen.getByRole("button", { name: "Action" });
    const email = screen.getByRole("radio", { name: "Email" });
    const phone = screen.getByRole("radio", { name: "Phone" });
    for (const control of [action, email, phone]) {
      Object.defineProperty(control, "getClientRects", { value: () => [new DOMRect(0, 0, 20, 20)] });
    }
    const tab = (focused: HTMLElement, shiftKey = false) =>
      fireEvent.keyDown(focused, { key: "Tab", shiftKey });
    action.focus();
    expect(tab(action, true)).toBe(false);
    expect(document.activeElement).toBe(phone);
    expect(tab(phone)).toBe(false);
    expect(document.activeElement).toBe(action);

    view.rerender(on(true));
    phone.focus();
    expect(tab(phone, true)).toBe(false);
    expect(document.activeElement).toBe(action);
    expect(tab(action)).toBe(false);
    expect(document.activeElement).toBe(email);
    expect(panel.querySelector("input:checked")).toBeNull();
  },
);

it.each([
  ["Dialog", false, Dialog], ["Dialog", true, Dialog], ["Drawer", true, Drawer],
] as const)("%s keeps a new opening created during confirmation (guarded=%s)", async (_kind, guarded, Layer) => {
  const ref = createRef<DialogInstance>();
  const confirm = vi.fn(), close = vi.fn();
  const guard: DialogBeforeClose | undefined = guarded ? () => Promise.resolve(true) : undefined;
  function Owner() {
    const [open, setOpen] = useState(true);
    const [title, setTitle] = useState("Original dialog");
    return <Layer ref={ref} open={open} title={title} beforeClose={guard}
      onOpenChange={next => { close(next); setOpen(next); }}
      onConfirm={() => {
        confirm();
        if (title !== "Original dialog") return;
        flushSync(() => setOpen(false));
        flushSync(() => { setTitle("New dialog"); setOpen(true); });
      }} />;
  }
  render(<Owner />);
  await act(async () => { ref.current!.confirm(); });
  expect(confirm).toHaveBeenCalledTimes(1);
  expect(close).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog", {name: "New dialog"})).toBeTruthy();

  await act(async () => { ref.current!.confirm(); });
  expect(confirm).toHaveBeenCalledTimes(2);
  expect(close).toHaveBeenCalledExactlyOnceWith(false);
});

it("coalesces an imperative close called inside the confirm callback", () => {
  const ref = createRef<DialogInstance>();
  const events: string[] = [];
  render(<Dialog ref={ref} open
    onConfirm={() => { events.push("confirm"); ref.current!.close(); }}
    onOpenChange={open => events.push(String(open))} />);
  act(() => ref.current!.confirm());
  expect(events).toEqual(["confirm", "false"]);
  act(() => ref.current!.close());
  expect(events).toEqual(["confirm", "false", "false"]);
});

it.each([false, true])("applies consecutive instance commands with controlled=%s", controlled => {
  const ref = createRef<DialogInstance>();
  const events: string[] = [];
  render(<Dialog ref={ref} defaultOpen open={controlled ? true : undefined}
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

it.each([["Dialog",Dialog],["Drawer",Drawer]] as const)(
  "restores the original opener after an underlying %s closes before its dialog",
  async (_name, Layer) => {
    const layers = (lower:boolean, upper:boolean) => <>
      <button>Open lower layer</button>
      <Layer open={lower} title="Lower layer" unmountOnClose lockScroll={false}>
        <button>Open upper layer</button>
      </Layer>
      <Dialog open={upper} title="Upper layer" unmountOnClose lockScroll={false}/>
    </>;
    const view = render(layers(false,false));
    const opener = screen.getByRole("button",{name:"Open lower layer"});
    opener.focus();
    view.rerender(layers(true,false));
    const nestedOpener = screen.getByRole("button",{name:"Open upper layer"});
    nestedOpener.focus();
    view.rerender(layers(true,true));
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("dialog",{name:"Upper layer"})));
    view.rerender(layers(true,false));
    await waitFor(() => expect(document.activeElement).toBe(nestedOpener));
    view.rerender(layers(true,true));
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("dialog",{name:"Upper layer"})));
    view.rerender(layers(false,true));
    await waitFor(() => expect(nestedOpener.isConnected).toBe(false));
    expect(document.activeElement).toBe(screen.getByRole("dialog",{name:"Upper layer"}));
    view.rerender(layers(false,false));
    await waitFor(() => expect(document.activeElement).toBe(opener));
  },
);

it("keeps focus already in the destination document when moving an open dialog", async () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  const owner = frame.contentDocument!;
  const external = owner.createElement("button");
  const target = owner.createElement("div");
  owner.body.append(external, target);
  const dialog = (container: HTMLElement | false) => <Dialog open title="Moving draft" popupContainer={container} lockScroll={false}/>;
  const view = render(dialog(false));
  try {
    external.focus();
    expect(owner.activeElement).toBe(external);
    view.rerender(dialog(target));
    await act(async () => {});
    expect(target.querySelector('[role="dialog"]')).not.toBeNull();
    expect(owner.activeElement).toBe(external);
  } finally {
    view.unmount();
    frame.remove();
  }
});

it("routes modal keyboard and close-on-route events through the dialog's new document", async () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  const owner = frame.contentDocument!;
  const change = vi.fn();
  const dialog = (container: HTMLElement | false) => <Dialog open title="Moving draft" popupContainer={container}
    closeOnRouteChange onOpenChange={change}><input aria-label="Draft"/></Dialog>;
  const view = render(dialog(false));
  try {
    view.rerender(dialog(owner.body));
    await act(async () => {});
    const panel = owner.querySelector<HTMLElement>('[role="dialog"]')!;
    const draft = panel.querySelector<HTMLInputElement>('input')!;
    Object.defineProperty(draft, "getClientRects", {value: () => [new DOMRect(0, 0, 100, 20)]});
    panel.focus();
    expect(fireEvent.keyDown(panel, {key:"Tab"})).toBe(false);
    expect(owner.activeElement).toBe(draft);
    fireEvent(window, new Event("popstate"));
    expect(change).not.toHaveBeenCalled();
    fireEvent(owner.defaultView!, new Event("popstate"));
    expect(change).toHaveBeenCalledExactlyOnceWith(false);
  } finally {
    view.unmount();
    frame.remove();
  }
});

it("forwards the confirmation event before the close request and restores opening focus", async () => {
  const opener = document.createElement("button");
  document.body.appendChild(opener);
  try {
    opener.focus();
    const calls: string[] = [];
    render(<Dialog defaultOpen title="Archive?" confirmButtonText="Archive" onConfirm={event => calls.push(event.type)}
      onOpenChange={open => calls.push(String(open))}/>);
    expect(document.activeElement).toBe(screen.getByRole("dialog", {name: "Archive?"}));
    fireEvent.click(screen.getByRole("button", {name: "Archive"}));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(calls).toEqual(["click", "false"]);
    expect(document.activeElement).toBe(opener);
  } finally { opener.remove(); }
});

it("guards Escape and requires a pointer start on the wrapper to request overlay dismissal", async () => {
  const guard = vi.fn(() => false);
  const click = vi.fn();
  render(<Dialog defaultOpen title="Review" beforeClose={guard} onClickOverlay={click}/>);
  const panel = screen.getByRole("dialog");
  const wrapper = panel.parentElement!;
  fireEvent.keyDown(panel, {key:"Escape"});
  await waitFor(() => expect(panel.hasAttribute("aria-busy")).toBe(false));
  expect(guard).toHaveBeenCalledTimes(1);
  fireEvent.pointerDown(panel);
  fireEvent.click(wrapper);
  expect(click).not.toHaveBeenCalled();
  fireEvent.pointerDown(wrapper);
  fireEvent.click(wrapper);
  await waitFor(() => expect(panel.hasAttribute("aria-busy")).toBe(false));
  expect(click).toHaveBeenCalledOnce();
  expect(guard).toHaveBeenCalledTimes(2);
});

it.each([
  ["Dialog", Dialog, ".c-dialog-wrapper"],
  ["Drawer", Drawer, ".c-drawer-overlay"],
] as const)("discards a %s backdrop press when the layer closes and reopens", (_name, Layer, selector) => {
  const clicked = vi.fn();
  const close = vi.fn();
  const layer = (open: boolean) => <Layer open={open} title="Review"
    onClickOverlay={clicked} onOpenChange={close} />;
  const view = render(layer(true));
  const backdrop = document.querySelector(selector)!;

  fireEvent.pointerDown(backdrop);
  view.rerender(layer(false));
  view.rerender(layer(true));
  expect(document.querySelector(selector)).toBe(backdrop);
  fireEvent.click(backdrop);

  expect(clicked).not.toHaveBeenCalled();
  expect(close).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog", { name: "Review" })).toBeTruthy();

  fireEvent.pointerDown(backdrop);
  fireEvent.click(backdrop);
  expect(clicked).toHaveBeenCalledTimes(1);
  expect(close).toHaveBeenCalledExactlyOnceWith(false);
});

it.each([
  ["Dialog", Dialog, ".c-dialog-wrapper"],
  ["Drawer", Drawer, ".c-drawer-overlay"],
] as const)("%s stops handling Escape and backdrop clicks as soon as uncontrolled closure is accepted", (_name, Layer, selector) => {
  const escape = vi.fn();
  const clicked = vi.fn();
  const close = vi.fn();
  render(<Layer defaultOpen title="Review" onKeyEscape={escape} onClickOverlay={clicked} onOpenChange={close} />);
  const panel = screen.getByRole("dialog");
  const backdrop = document.querySelector(selector)!;
  const first = new KeyboardEvent("keydown", {key: "Escape", bubbles: true, cancelable: true});
  const second = new KeyboardEvent("keydown", {key: "Escape", bubbles: true, cancelable: true});

  act(() => {
    fireEvent.pointerDown(backdrop);
    panel.dispatchEvent(first);
    panel.dispatchEvent(second);
    backdrop.dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true}));
  });

  expect(first.defaultPrevented).toBe(true);
  expect(second.defaultPrevented).toBe(false);
  expect(escape).toHaveBeenCalledExactlyOnceWith(first);
  expect(clicked).not.toHaveBeenCalled();
  expect(close).toHaveBeenCalledExactlyOnceWith(false);
});

it("waits for the longest panel transition, and discards a leave interrupted by reopening", async () => {
  const opened = vi.fn(), closed = vi.fn();
  const dialog = (open: boolean) => <Dialog open={open} title="Review" unmountOnClose
    dialogAnimationName="panel-motion" overlayAnimationName="scrim-motion"
    dialogStyle={{transitionProperty:"opacity, transform", transitionDuration:"100ms, 2s", transitionDelay:"0s"}}
    overlayStyle={{transitionProperty:"opacity", transitionDuration:"1s", transitionDelay:"0s"}}
    onOpened={opened} onClosed={closed}/>;
  const view = render(dialog(true));
  const panel = screen.getByRole("dialog");
  const scrim = document.querySelector(".c-dialog-overlay")!;
  expect(panel.classList.contains("panel-motion-enter-active")).toBe(true);
  expect(scrim.classList.contains("scrim-motion-enter-active")).toBe(true);
  const end = (propertyName: string) => {
    const event = new Event("transitionend", {bubbles:true});
    Object.defineProperty(event, "propertyName", {value:propertyName});
    fireEvent(panel, event);
  };
  await waitFor(() => expect(panel.classList.contains("panel-motion-enter-from")).toBe(false));
  end("opacity");
  expect(opened).not.toHaveBeenCalled();
  end("transform");
  expect(opened).toHaveBeenCalledOnce();
  view.rerender(dialog(false));
  await waitFor(() => expect(panel.classList.contains("panel-motion-leave-to")).toBe(true));
  view.rerender(dialog(true));
  expect(panel.classList.contains("panel-motion-leave-active")).toBe(false);
  expect(screen.getByRole("dialog")).toBe(panel);
  expect(closed).not.toHaveBeenCalled();
  view.rerender(dialog(false));
  await waitFor(() => expect(panel.classList.contains("panel-motion-leave-to")).toBe(true));
  end("transform");
  await waitFor(() => expect(panel.isConnected).toBe(false));
  expect(closed).toHaveBeenCalledOnce();
});


it("waits for the effective longest transition when a shorter opacity overrides all", async () => {
  const opened = vi.fn(), closed = vi.fn();
  const tree = (open: boolean) => <Dialog open={open} title="Review" unmountOnClose
    dialogAnimationName="panel-motion"
    dialogStyle={{transitionProperty:"all, opacity", transitionDuration:"2s, 100ms", transitionDelay:"0s"}}
    onOpened={opened} onClosed={closed}/>;
  const view = render(tree(true));
  const panel = screen.getByRole("dialog", {name:"Review"});
  const end = (propertyName: string) => {
    const event = new Event("transitionend", {bubbles:true});
    Object.defineProperty(event, "propertyName", {value:propertyName});
    fireEvent(panel, event);
  };
  expect(panel.classList.contains("panel-motion-enter-from")).toBe(true);
  await waitFor(() => expect(panel.classList.contains("panel-motion-enter-from")).toBe(false));
  end("opacity");
  expect(opened).not.toHaveBeenCalled();
  end("transform");
  expect(opened).toHaveBeenCalledOnce();

  view.rerender(tree(false));
  await waitFor(() => expect(panel.classList.contains("panel-motion-leave-to")).toBe(true));
  end("opacity");
  expect(closed).not.toHaveBeenCalled();
  expect(panel.isConnected).toBe(true);
  end("transform");
  await waitFor(() => expect(panel.isConnected).toBe(false));
  expect(closed).toHaveBeenCalledOnce();
});

it("waits for an opacity-only custom dialog transition", async () => {
  const opened = vi.fn();
  render(<Dialog open title="Review" dialogAnimationName="panel-motion"
    dialogStyle={{transitionProperty:"opacity", transitionDuration:"1s", transitionDelay:"0s"}} onOpened={opened}/>);
  const panel = screen.getByRole("dialog", {name:"Review"});
  expect(panel.classList.contains("panel-motion-enter-from")).toBe(true);
  await waitFor(() => expect(panel.classList.contains("panel-motion-enter-from")).toBe(false));
  expect(opened).not.toHaveBeenCalled();
  const event = new Event("transitionend", {bubbles:true});
  Object.defineProperty(event, "propertyName", {value:"opacity"});
  fireEvent(panel, event);
  expect(opened).toHaveBeenCalledOnce();
});

it("allows confirmation after hiding and restoring a dialog with a pending guard", async () => {
  const guard = vi.fn<DialogBeforeClose>(() => {});
  const confirm = vi.fn();
  function dialog(mode: "visible" | "hidden") {
    return <Activity mode={mode}><Dialog defaultOpen beforeClose={guard} onConfirm={confirm}
      title="Archive draft" confirmButtonText="Archive"/></Activity>;
  }
  const view = render(dialog("visible"));
  fireEvent.click(screen.getByRole("button", {name:"Archive"}));
  const [,finishFirst,first] = guard.mock.calls[0];
  expect(screen.getByRole("dialog").getAttribute("aria-busy")).toBe("true");
  view.rerender(dialog("hidden"));
  expect(first.signal.aborted).toBe(true);
  view.rerender(dialog("visible"));
  expect(screen.getByRole("dialog").hasAttribute("aria-busy")).toBe(false);
  fireEvent.click(screen.getByRole("button", {name:"Archive"}));
  await act(async () => finishFirst(true));
  expect(confirm).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog").getAttribute("aria-busy")).toBe("true");
  await act(async () => guard.mock.calls[1][1](true));
  expect(confirm).toHaveBeenCalledOnce();
});

it("starts a drag only when the native pointer reaches the dialog header", () => {
  const title = <><span>Drag handle</span>{createPortal(<button>External action</button>, document.body)}</>;
  const view = render(<Dialog open draggable title={title}/>);
  const panel = screen.getByRole("dialog");
  function pointer(target: Element | Document, type: string, x: number) {
    const event = new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: 10, button: 0 });
    Object.assign(event, { pointerId: 3, isPrimary: true });
    fireEvent(target, event);
    return event;
  }
  const external = pointer(screen.getByText("External action"), "pointerdown", 10);
  pointer(document, "pointermove", 40);
  expect(external.defaultPrevented).toBe(false);
  expect(panel.style.transform).toBe("");
  pointer(screen.getByText("Drag handle"), "pointerdown", 10);
  pointer(document, "pointermove", 40);
  expect(panel.style.transform).toBe("translate(30px, 0px)");
  expect(panel.parentElement?.classList.contains("c-dialog-wrapper-moved")).toBe(true);
  const header = panel.querySelector<HTMLElement>(".c-dialog-header")!;
  header.hasPointerCapture = () => true;
  const release = vi.fn(() => { throw new DOMException("Pointer is no longer active", "NotFoundError"); });
  header.releasePointerCapture = release;
  view.rerender(<Dialog open draggable fullscreen title={title}/>);
  expect(release).toHaveBeenCalledWith(3);
  pointer(document, "pointermove", 70);
  expect(panel.style.transform).toBe("");
  view.rerender(<Dialog open draggable title={title}/>);
  pointer(screen.getByText("Drag handle"), "pointerdown", 10);
  pointer(document, "pointermove", 20);
  expect(panel.style.transform).toBe("translate(10px, 0px)");
});

it("uses the configured prefix throughout the portalled dialog and fullscreen wrapper", () => {
  const dialog = (fullscreen: boolean) => <ConfigProvider prefixCls="warehouse">
    <Dialog open fullscreen={fullscreen} draggable topDivider bottomDivider title="Review" status="info" message="Ready"/>
  </ConfigProvider>;
  const view = render(dialog(false));
  const panel = screen.getByRole("dialog", { name: "Review" });
  expect(panel.className).toContain("warehouse-dialog-draggable");
  expect(panel.className).toContain("warehouse-dialog--status-info");
  expect(panel.parentElement?.classList.contains("warehouse-dialog-wrapper-align-center")).toBe(true);
  expect(panel.closest(".warehouse-dialog-container")?.querySelector(".warehouse-dialog-overlay")).toBeTruthy();
  expect(panel.querySelector(".warehouse-dialog-header--divider .warehouse-dialog-title-icon")).toBeTruthy();
  expect(panel.querySelector(".warehouse-dialog-close-btn")).toBeTruthy();
  expect(panel.querySelector(".warehouse-dialog-body")?.textContent).toBe("Ready");
  expect(panel.querySelector(".warehouse-dialog-footer--divider")).toBeTruthy();
  view.rerender(dialog(true));
  expect(panel.classList.contains("warehouse-dialog-fullscreen")).toBe(true);
  expect(panel.parentElement?.classList.contains("warehouse-dialog-wrapper-align-center")).toBe(false);
});

it("uses the stylesheet width for zero and fullscreen, retaining a non-centered top", () => {
  const view = render(<Dialog open alignCenter={false} width={0} top={0}/>);
  const panel = screen.getByRole("dialog");
  expect(panel.style.width).toBe("");
  expect(panel.style.top).toBe("0px");
  view.rerender(<Dialog open fullscreen alignCenter={false} width={320} top={-12}/>);
  expect(panel.style.width).toBe("");
  expect(panel.style.top).toBe("-12px");
  view.rerender(<Dialog open width={320} top={-12}/>);
  expect(panel.style.width).toBe("320px");
  expect(panel.style.top).toBe("");
});

it("restores focus to the actual opener inside nested shadow roots", async () => {
  const host = document.createElement("div");
  const innerHost = document.createElement("div");
  const opener = document.createElement("button");
  const root = host.attachShadow({ mode: "open" });
  const innerRoot = innerHost.attachShadow({ mode: "open" });
  root.append(innerHost);
  innerRoot.append(opener);
  document.body.append(host);
  try {
    opener.focus();
    expect(document.activeElement).toBe(host);
    expect(innerRoot.activeElement).toBe(opener);
    render(<Dialog defaultOpen title="Review changes" confirmButtonText="Save changes" />);
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole("dialog")));
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(innerRoot.activeElement).toBe(opener));
    expect(document.activeElement).toBe(host);
  } finally {
    host.remove();
  }
});

it("retires the current drag when the dialog moves to another document", async () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  const owner = frame.contentDocument!;
  const tree = (container: HTMLElement | false) => <Dialog open draggable lockScroll={false}
    popupContainer={container} title={<span data-handle>Drag address</span>}/>;
  const view = render(tree(false));
  const pointer = (target: Element | Document, type: string, x: number) => {
    const event = new MouseEvent(type, { bubbles:true, cancelable:true, button:0, clientX:x });
    Object.assign(event, {pointerId:3, isPrimary:true});
    fireEvent(target, event);
  };
  try {
    const panel = screen.getByRole("dialog");
    const handle = panel.querySelector("[data-handle]")!;
    pointer(handle, "pointerdown", 10);
    pointer(document, "pointermove", 30);
    expect(panel.style.transform).toBe("translate(20px, 0px)");
    view.rerender(tree(owner.body));
    await act(async () => {});
    expect(owner.body.contains(panel)).toBe(true);
    pointer(document, "pointermove", 80);
    expect(panel.style.transform).toBe("translate(20px, 0px)");
    pointer(handle, "pointerdown", 50);
    pointer(owner, "pointermove", 80);
    expect(panel.style.transform).toBe("translate(50px, 0px)");
  } finally {
    view.unmount();
    frame.remove();
  }
});

it("toggles c-dialog--flush modifier when flush is enabled", () => {
  const view = render(<Dialog open popupContainer={false} title="Settings">Rows</Dialog>);
  const panel = screen.getByRole("dialog");
  expect(panel.classList.contains("c-dialog--flush")).toBe(false);
  view.rerender(<Dialog open popupContainer={false} title="Settings" flush>Rows</Dialog>);
  expect(panel.classList.contains("c-dialog--flush")).toBe(true);
});
