import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Activity, useState } from "react";
import { flushSync } from "react-dom";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import { ConfigProvider } from "../../config-provider";
import { Popconfirm, type PopconfirmProps } from "../index";

afterEach(cleanup);
const reference = <button>Remove</button>;
const common = {content:"Remove draft?", confirmButtonText:"Confirm", cancelText:"Cancel", children:reference};

it("ignores a click when the consumer replaces the guard in the button handler", async () => {
  const initial = vi.fn<NonNullable<PopconfirmProps["beforeConfirm"]>>(() => true);
  const replacement = vi.fn<NonNullable<PopconfirmProps["beforeConfirm"]>>(() => true);
  const confirm = vi.fn();
  function Owner() {
    const [updated, setUpdated] = useState(false);
    return <Popconfirm {...common} defaultOpen beforeConfirm={updated ? replacement : initial} onConfirm={confirm}
      confirmButtonProps={{onClick:() => { if (!updated) flushSync(() => setUpdated(true)); }}} />;
  }
  render(<Owner />);
  const button = () => screen.getByRole("button", { name:"Confirm" });
  await act(async () => { fireEvent.click(button()); });
  expect(initial).not.toHaveBeenCalled();
  expect(replacement).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
  await act(async () => { fireEvent.click(button()); });
  expect(replacement).toHaveBeenCalledOnce();
  expect(confirm).toHaveBeenCalledOnce();
});

it("does not request closing after confirmation removes the owner", () => {
  const close = vi.fn();
  function Owner() {
    const [visible, setVisible] = useState(true);
    return visible ? <Popconfirm {...common} open onOpenChange={close}
      onConfirm={() => flushSync(() => setVisible(false))} /> : <p>Removed</p>;
  }
  render(<Owner />);
  fireEvent.click(screen.getByRole("button", { name:"Confirm" }));
  expect(screen.getByText("Removed")).toBeTruthy();
  expect(close).not.toHaveBeenCalled();
});

it("focuses and describes the dialog, then emits the action before the close request", () => {
  Popconfirm.setPropsDefaults({confirmButtonText:"Confirm",content:"Remove draft?"});
  onTestFinished(() => Popconfirm.setPropsDefaults({confirmButtonText:undefined,content:undefined}));
  const events: unknown[] = [];
  render(<Popconfirm onConfirm={() => events.push("confirm")} onOpenChange={value => events.push(value)}>{reference}</Popconfirm>);
  const button = screen.getByRole("button", {name:"Remove"});
  fireEvent.click(button);
  const dialog = screen.getByRole("dialog", {name:"Confirm"});
  expect(document.activeElement).toBe(dialog);
  expect(document.getElementById(dialog.getAttribute("aria-describedby")!)?.textContent).toBe("Remove draft?");
  fireEvent.click(screen.getByRole("button", {name:"Confirm"}));
  expect(events).toEqual([true,"confirm",false]);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(button);
});

it("blocks duplicate actions, accepts callback denial and permits retry after errors", async () => {
  const failed = vi.fn(), confirm = vi.fn(), close = vi.fn();
  const hook = vi.fn<NonNullable<PopconfirmProps["beforeConfirm"]>>().mockImplementationOnce(() => {})
    .mockRejectedValueOnce(Error("offline")).mockResolvedValueOnce(true);
  render(<Popconfirm {...common} open beforeConfirm={hook} onConfirm={confirm} onGuardError={failed} onOpenChange={close} />);
  const button = screen.getByRole("button", {name:"Confirm"});
  fireEvent.click(button); fireEvent.click(button);
  expect(hook).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("button",{name:"Cancel"}).hasAttribute("disabled")).toBe(true);
  await act(async () => hook.mock.calls[0][1](false));
  await act(async () => fireEvent.click(button));
  expect(failed).toHaveBeenCalledWith(Error("offline"), "confirm");
  await act(async () => fireEvent.click(button));
  expect(confirm).toHaveBeenCalledOnce();
  expect(close).toHaveBeenCalledExactlyOnceWith(false);
  expect(screen.getByRole("dialog")).toBeTruthy();
});

it("aborts stale guards on replacement and ignores late completion after unmount", async () => {
  const hook = vi.fn<NonNullable<PopconfirmProps["beforeConfirm"]>>(() => {}), next = vi.fn<NonNullable<PopconfirmProps["beforeConfirm"]>>(() => {});
  const confirm = vi.fn();
  const view = render(<Popconfirm {...common} defaultOpen beforeConfirm={hook} onConfirm={confirm} />);
  fireEvent.click(screen.getByRole("button",{name:"Confirm"}));
  view.rerender(<Popconfirm {...common} defaultOpen beforeConfirm={next} onConfirm={confirm} />);
  expect(hook.mock.calls[0][2].signal.aborted).toBe(true);
  fireEvent.click(screen.getByRole("button",{name:"Confirm"}));
  view.unmount();
  expect(next.mock.calls[0][2].signal.aborted).toBe(true);
  await act(async () => { hook.mock.calls[0][1](); next.mock.calls[0][1](); });
  expect(confirm).not.toHaveBeenCalled();
});

it("ignores an old cancel completion after an external close and accepts a fresh cancellation", async () => {
  const cancel = vi.fn(), guard = vi.fn<NonNullable<PopconfirmProps["beforeCancel"]>>(() => {});
  const view = render(<Popconfirm {...common} open beforeCancel={guard} onCancel={cancel} />);
  fireEvent.click(screen.getByRole("button", {name:"Cancel"}));
  view.rerender(<Popconfirm {...common} open={false} beforeCancel={guard} onCancel={cancel} />);
  expect(guard.mock.calls[0][2].signal.aborted).toBe(true);
  view.rerender(<Popconfirm {...common} open beforeCancel={guard} onCancel={cancel} />);
  fireEvent.click(screen.getByRole("button", {name:"Cancel"}));
  await act(async () => guard.mock.calls[0][1]());
  expect(cancel).not.toHaveBeenCalled();
  await act(async () => guard.mock.calls[1][1]());
  expect(cancel).toHaveBeenCalledOnce();
});

it("resets busy actions when a hidden confirmation is restored", async () => {
  const confirm = vi.fn();
  const guard = vi.fn<NonNullable<PopconfirmProps["beforeConfirm"]>>(() => {});
  const draw = (mode: "visible" | "hidden") => (
    <Activity mode={mode}>
      <Popconfirm {...common} defaultOpen beforeConfirm={guard} onConfirm={confirm} />
    </Activity>
  );
  const view = render(draw("visible"));
  fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
  expect(screen.getByRole("button", { name: "Cancel" }).hasAttribute("disabled")).toBe(true);
  view.rerender(draw("hidden"));
  expect(guard.mock.calls[0][2].signal.aborted).toBe(true);
  await act(async () => guard.mock.calls[0][1]());
  view.rerender(draw("visible"));
  expect(screen.getByRole("button", { name: "Cancel" }).hasAttribute("disabled")).toBe(false);
  expect(confirm).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
  await act(async () => guard.mock.calls[1][1]());
  expect(confirm).toHaveBeenCalledOnce();
});

it("keeps nested reference semantics and focus on the bound action across controlled close requests", () => {
  const preview = vi.fn(), onOpenChange = vi.fn();
  const draw = (open: boolean) => <Popconfirm open={open} onOpenChange={onOpenChange} content="Archive draft?"
    renderReference={({bindReference}) => <div>
      <button onClick={preview}>Preview</button>
      <button {...bindReference()}>Archive</button>
    </div>} />;
  const view = render(draw(false));
  const other = screen.getByRole("button", {name:"Preview"});
  const archive = screen.getByRole("button", {name:"Archive"});
  fireEvent.click(other);
  expect(preview).toHaveBeenCalledOnce();
  expect(onOpenChange).not.toHaveBeenCalled();
  expect(other.hasAttribute("aria-haspopup")).toBe(false);
  expect(archive.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(archive);
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
  view.rerender(draw(true));
  const dialog = screen.getByRole("dialog");
  expect(archive.getAttribute("aria-controls")).toBe(dialog.id);
  expect(document.activeElement).toBe(dialog);
  fireEvent.keyDown(dialog,{key:"Escape"});
  expect(onOpenChange).toHaveBeenLastCalledWith(false);
  expect(document.activeElement).toBe(dialog);
  view.rerender(draw(false));
  expect(document.activeElement).toBe(archive);
  expect(archive.getAttribute("aria-expanded")).toBe("false");
});

it("merges nested content and arrow classes under the configured prefix", () => {
  render(<ConfigProvider prefixCls="custom">
    <Popconfirm {...common} defaultOpen status="danger"
      contentClass={["review-panel", [{ selected: true, hidden: false }]]}
      arrowClass={{ "review-arrow": true, hidden: false }} />
  </ConfigProvider>);
  const dialog = screen.getByRole("dialog");
  expect([...dialog.classList]).toEqual(["custom-popconfirm-popup-content", "review-panel", "selected"]);
  expect(dialog.querySelector(".custom-popconfirm-icon .c-icon-close-circle-fill")).toBeTruthy();
  const arrow = dialog.parentElement!.querySelector(".custom-popconfirm-popup-arrow");
  expect(arrow?.classList.contains("review-arrow")).toBe(true);
  expect(arrow?.classList.contains("hidden")).toBe(false);
});

it("keeps the confirmation usable when a JavaScript caller supplies an unknown status", () => {
  const confirm = vi.fn();
  render(<Popconfirm {...common} defaultOpen status={"unknown" as never} onConfirm={confirm} />);
  expect(screen.getByRole("dialog").querySelector(".c-popconfirm-icon svg")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
  expect(confirm).toHaveBeenCalledOnce();
});

it("reports a pending confirmation through the latest committed callbacks", async () => {
  const guard = vi.fn<NonNullable<PopconfirmProps["beforeConfirm"]>>(() => {});
  const oldConfirm = vi.fn(), nextConfirm = vi.fn();
  const oldChange = vi.fn(), nextChange = vi.fn();
  const view = render(<Popconfirm {...common} open beforeConfirm={guard}
    onConfirm={oldConfirm} onOpenChange={oldChange} />);
  fireEvent.click(screen.getByRole("button", {name:"Confirm"}));
  view.rerender(<Popconfirm {...common} open beforeConfirm={guard}
    onConfirm={nextConfirm} onOpenChange={nextChange} />);
  expect(guard.mock.calls[0][2].signal.aborted).toBe(false);
  await act(async () => guard.mock.calls[0][1]());
  expect(oldConfirm).not.toHaveBeenCalled();
  expect(oldChange).not.toHaveBeenCalled();
  expect(nextConfirm).toHaveBeenCalledOnce();
  expect(nextChange).toHaveBeenCalledExactlyOnceWith(false);
});
