import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import AutoComplete from "..";
import { FormFieldContext } from "../../form/context";

afterEach(cleanup);
const confirm = () => within(screen.getByRole("dialog")).queryByRole("button",{name:/confirm|确定|确认/i});

it("offers confirmation for changed free text and preserves a rejected draft for retry", async () => {
  const update = vi.fn();
  const change = vi.fn();
  const guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  render(<AutoComplete aria-label="Destination" editMode="click" defaultValue="old" options={["Harbor"]}
    beforeCommit={guard} onValueChange={update} onChange={change}/>);
  const reference = screen.getByRole("button",{name:"Destination"});
  fireEvent.click(reference);
  const input = screen.getByRole("combobox") as HTMLInputElement;
  expect(confirm()).toBeNull();
  fireEvent.change(input,{target:{value:"custom"}});
  expect(confirm()).toBeTruthy();
  fireEvent.change(input,{target:{value:"old"}});
  expect(confirm()).toBeNull();
  fireEvent.change(input,{target:{value:"custom"}});
  fireEvent.click(confirm()!);
  await waitFor(()=>expect((confirm() as HTMLButtonElement).disabled).toBe(false));
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(input.value).toBe("custom");
  fireEvent.click(confirm()!);
  await waitFor(()=>expect(reference.textContent).toBe("custom"));
  expect(change.mock.calls.map(([v])=>v)).toEqual(["custom"]);
  expect(guard.mock.calls[0][0]).toEqual({value:"custom",previousValue:"old"});
  expect(update).toHaveBeenCalledOnce();
  expect(update).toHaveBeenCalledBefore(change);
});

it("inherits double-click editing, shares the option loader and publishes a keyboard choice once", async () => {
  const change = vi.fn(), select = vi.fn(), notify = vi.fn();
  const options = vi.fn(async()=>["Harbor"]);
  render(<FormFieldContext.Provider value={{editMode:"dblclick",notify}}>
    <AutoComplete options={options} aria-label="Destination" shouldOpen={()=>true} onChange={change} onSelect={select}/>
  </FormFieldContext.Provider>);
  const reference = screen.getByRole("button",{name:"Destination"});
  fireEvent.click(reference);
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.doubleClick(reference);
  await within(screen.getByRole("dialog")).findByRole("option");
  fireEvent.keyDown(screen.getByRole("combobox"),{key:"Enter"});
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(reference.textContent).toBe("Harbor");
  expect(options).toHaveBeenCalledTimes(1);
  expect(change.mock.calls[0][1]).toBe(select.mock.calls[0][2]);
  expect(notify.mock.calls.filter(([kind])=>kind==="change")).toHaveLength(1);
});

it("allows Escape to discard a candidate when confirmation is required", async () => {
  const change = vi.fn();
  render(<AutoComplete defaultValue="old" aria-label="Destination" editMode="click" needConfirm
    options={["Harbor"]} filterOption={false} defaultOpen onChange={change}/>);
  fireEvent.click(await screen.findByRole("option"));
  expect((screen.getByRole("combobox") as HTMLInputElement).value).toBe("Harbor");
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(screen.getByRole("combobox"),{key:"Escape"});
  const reference = screen.getByRole("button",{name:"Destination"});
  expect(reference.textContent).toBe("old");
  fireEvent.click(reference);
  fireEvent.click(await screen.findByRole("option"));
  fireEvent.click(confirm()!);
  expect(reference.textContent).toBe("Harbor");
  expect(change.mock.calls.map(([v])=>v)).toEqual(["Harbor"]);
});

it("retains the accepted uncontrolled value when switching presentation and preserves raw null for reading", () => {
  const view = render(<AutoComplete defaultValue="old" aria-label="Destination"/>);
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"new"}});
  view.rerender(<AutoComplete editMode="click" aria-label="Destination"/>);
  expect(screen.getByRole("button",{name:"Destination"}).textContent).toBe("new");
  const read = vi.fn(({text}:{text:string})=>text);
  view.rerender(<AutoComplete readPretty value={null} emptyText="No destination" renderRead={read}/>);
  expect(screen.queryByRole("combobox")).toBeNull();
  expect(screen.getByText("No destination")).toBeTruthy();
  expect(read).toHaveBeenCalledWith({value:null,text:"No destination"});
});

it.each(["Escape", "Cancel", "outside"] as const)("does not report queued option activation after %s", async action => {
  const selected = vi.fn(), changed = vi.fn();
  render(<AutoComplete aria-label="Destination" editMode="click" defaultOpen options={["Harbor"]}
    shouldOpen={() => true} onSelect={selected} onValueChange={changed}/>);
  const dialog = screen.getByRole("dialog");
  const input = within(dialog).getByRole("combobox");
  const row = within(dialog).getByRole("option", {name:"Harbor"});
  const cancel = within(dialog).getByRole("button", {name:/cancel|取消/i});

  act(() => {
    if (action === "Escape") fireEvent.keyDown(input, {key:"Escape"});
    else if (action === "Cancel") fireEvent.click(cancel);
    else fireEvent.pointerDown(document.body);
    fireEvent.keyDown(input, {key:"Enter"});
    fireEvent.click(row);
  });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(selected).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole("button", {name:"Destination"}));
  fireEvent.click(await screen.findByRole("option", {name:"Harbor"}));
  expect(selected.mock.calls.map(([value]) => value)).toEqual(["Harbor"]);
  expect(changed).toHaveBeenCalledExactlyOnceWith("Harbor");
});

it("allows later choices when the owner keeps the deferred editor open", async () => {
  const selected = vi.fn(), changed = vi.fn(), requested = vi.fn();
  render(<AutoComplete aria-label="Destination" editMode="click" open options={["Harbor"]}
    shouldOpen={() => true} onSelect={selected} onValueChange={changed} onOpenChange={requested}/>);
  const input = screen.getByRole("combobox");
  const row = await screen.findByRole("option", {name:"Harbor"});

  await act(async () => {
    fireEvent.keyDown(input, {key:"Escape"});
    fireEvent.keyDown(input, {key:"Enter"});
    fireEvent.click(row);
  });
  expect(requested.mock.calls).toEqual([[false]]);
  expect(selected).not.toHaveBeenCalled();
  expect(changed).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog")).toBeTruthy();
  fireEvent.click(row);
  expect(selected.mock.calls.map(([value]) => value)).toEqual(["Harbor"]);
  expect(changed).toHaveBeenCalledExactlyOnceWith("Harbor");
});


it("ignores queued typing and clearing after a controlled editor asks to close", () => {
  const onInput = vi.fn(), onSearch = vi.fn(), onClear = vi.fn(), onOpenChange = vi.fn();
  render(<AutoComplete aria-label="Destination" editMode="click" open defaultValue="Harbor"
    clearable onInput={onInput} onSearch={onSearch} onClear={onClear} onOpenChange={onOpenChange} />);
  const dialog = within(screen.getByRole("dialog"));
  const input = dialog.getByRole<HTMLInputElement>("combobox");
  const clear = dialog.getByRole("button", {name:/^清空$|^清除$|^Clear$/i});

  act(() => {
    fireEvent.keyDown(input, {key:"Escape"});
    fireEvent.change(input, {target:{value:"Obsolete"}});
    fireEvent.click(clear);
  });
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(input.value).toBe("Harbor");
  expect(onInput).not.toHaveBeenCalled();
  expect(onSearch).not.toHaveBeenCalled();
  expect(onClear).not.toHaveBeenCalled();
});

it("stops clear and search when an editor callback disables the owning fieldset", () => {
  const onInput = vi.fn(), onSearch = vi.fn(), onValueChange = vi.fn();
  const disableOwner = () => { owner.disabled = true; };
  const view = render(<fieldset><AutoComplete aria-label="Destination" editMode="click" open
    defaultValue="Harbor" clearable onClear={disableOwner}
    onInput={value => { onInput(value); disableOwner(); }}
    onSearch={onSearch} onValueChange={onValueChange} /></fieldset>);
  const owner = view.container.querySelector("fieldset")!;
  const dialog = within(screen.getByRole("dialog"));
  const input = dialog.getByRole<HTMLInputElement>("combobox");

  act(() => {
    fireEvent.click(dialog.getByRole("button", {name:/^清空$|^清除$|^Clear$/i}));
    expect(owner.disabled).toBe(true);
    expect(input.value).toBe("Harbor");
    expect(onInput).not.toHaveBeenCalled();
    owner.disabled = false;
    fireEvent.change(input, {target:{value:"Obsolete"}});
    expect(owner.disabled).toBe(true);
    expect(onInput).toHaveBeenCalledExactlyOnceWith("Obsolete");
    expect(onSearch).not.toHaveBeenCalled();
  });
  expect(onValueChange).not.toHaveBeenCalled();
});
