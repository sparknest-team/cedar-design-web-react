import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Cascader } from "../index";

afterEach(cleanup);

const options = [
  { value: "one", label: "First" },
  { value: "two", label: "Second" },
  { value: "locked", label: "Locked", disabled: true },
];

it("restores the committed paths after rejecting an immediate popup selection", async () => {
  const change = vi.fn();
  const guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  render(<Cascader editMode="click" defaultOpen multiple pathMode needConfirm={false} options={options}
    defaultValue={[["one"]]} beforeCommit={guard} onChange={change} aria-label="Destination" />);
  const popup = within(screen.getByRole("dialog", {name:"Destination"}));
  const second = popup.getByRole("menuitemcheckbox", {name:/^Second/});
  await act(async () => fireEvent.keyDown(second, {key:"Enter"}));
  expect(change).not.toHaveBeenCalled();
  expect(second.getAttribute("aria-checked")).toBe("false");
  expect(popup.getByRole("menuitemcheckbox", {name:/^First/}).getAttribute("aria-checked")).toBe("true");

  await act(async () => fireEvent.keyDown(second, {key:"Enter"}));
  expect(guard.mock.calls.map(([change]) => change.value)).toEqual([[["one"], ["two"]], [["one"], ["two"]]]);
  expect(change).toHaveBeenCalledExactlyOnceWith([["one"], ["two"]]);
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("closes quietly when confirmation restores the same saved path", async () => {
  const guard = vi.fn(() => true), change = vi.fn();
  render(<Cascader editMode="click" defaultOpen multiple pathMode options={options}
    value={[["one"]]} beforeCommit={guard} onChange={change} aria-label="Destination" />);
  const popup = within(screen.getByRole("dialog", {name:"Destination"}));
  fireEvent.click(popup.getByRole("button", {name:/移除 First|Remove First/}));
  fireEvent.keyDown(popup.getByRole("menuitemcheckbox", {name:/^First/}), {key:"Enter"});
  await act(async () => fireEvent.click(popup.getByRole("button", {name:"确定"})));
  expect(guard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("keeps consecutive popup selections and immediately confirms all selected paths", async () => {
  const change = vi.fn();
  const guard = vi.fn(() => true);
  render(<Cascader editMode="click" defaultOpen pathMode multiple options={options}
    aria-label="Destination" beforeCommit={guard} onChange={change} />);
  const editor = screen.getByRole("dialog", { name: "Destination" });
  const first = within(editor).getByRole("menuitemcheckbox", { name: /^First/ });
  const second = within(editor).getByRole("menuitemcheckbox", { name: /^Second/ });

  await act(async () => {
    fireEvent.keyDown(first, { key: "Enter" });
    fireEvent.keyDown(second, { key: "Enter" });
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(within(editor).getByRole("button", { name: "确定" }));
  });

  expect(guard).toHaveBeenCalledExactlyOnceWith(
    { value: [["one"], ["two"]], previousValue: [] }, expect.any(Function), expect.any(Object),
  );
  expect(change).toHaveBeenCalledExactlyOnceWith([["one"], ["two"]]);
});

it("removes two selected paths in one popup batch and keeps the disabled path", async () => {
  const change = vi.fn();
  render(<Cascader editMode="click" defaultOpen pathMode multiple options={options}
    aria-label="Destination" defaultValue={[["one"], ["two"], ["locked"]]} onChange={change} />);
  const editor = screen.getByRole("dialog", { name: "Destination" });
  const selected = within(editor);
  const confirm = () => fireEvent.click(within(editor).getByRole("button", { name: "确定" }));
  const first = selected.getByRole("button", { name: /移除 First|Remove First/ });
  const second = selected.getByRole("button", { name: /移除 Second|Remove Second/ });
  const locked = selected.getByRole("button", { name: /移除 Locked|Remove Locked/ }) as HTMLButtonElement;
  expect(locked.disabled).toBe(true);

  await act(async () => {
    fireEvent.click(first);
    fireEvent.click(second);
    expect(change).not.toHaveBeenCalled();
    confirm();
  });
  expect(change).toHaveBeenCalledExactlyOnceWith([["locked"]]);
});
