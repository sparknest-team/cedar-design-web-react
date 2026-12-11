import { afterEach, expect, it, vi } from "vitest";
import { cleanup, createEvent, fireEvent, render, screen, within, waitFor } from "@testing-library/react";
import Select from "..";
import { Cascader } from "../../cascader";
import { FormFieldContext } from "../../form/context";

afterEach(cleanup);
it.each(["click","dblclick"] as const)("inherits %s editing and submits a single choice with its original event", async editMode=>{
  const change=vi.fn(), notify=vi.fn(), loader=vi.fn(async()=>[{value:"a",label:"Harbor"},{value:"b",label:"Pier"}]);
  const guard = vi.fn(() => true);
  render(<FormFieldContext.Provider value={{editMode,notify}}><Select defaultValue="a" aria-label="Stop" options={loader} beforeCommit={guard} onChange={change}/></FormFieldContext.Provider>);
  const field=screen.getByRole("button",{name:"Stop"});
  await waitFor(()=>expect(field.textContent).toBe("Harbor"));
  if (editMode==="dblclick") fireEvent.click(field);
  expect(screen.queryByRole("dialog")).toBeNull();
  if (editMode==="dblclick") fireEvent.doubleClick(field); else fireEvent.click(field);
  const option = await screen.findByRole("option",{name:"Pier"});
  const choose = createEvent.click(option);
  fireEvent(option, choose);
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(change.mock.calls[0][0]).toBe("b");
  expect(change.mock.calls[0][1]).toBe(choose);
  expect(guard).toHaveBeenCalledExactlyOnceWith({value:"b",previousValue:"a"}, expect.any(Function),
    expect.objectContaining({event:choose, signal:expect.any(AbortSignal)}));
  expect(field.textContent).toBe("Pier");
  expect(loader).toHaveBeenCalledTimes(1);
  expect(notify.mock.calls.filter(([kind])=>kind==="change")).toHaveLength(1);
});

it("discards a multiple draft, then allows a refused guard to be retried", async()=>{
  const guard=vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true), change=vi.fn();
  render(<Select editMode="click" multiple defaultValue={["a"]} options={["a","b"]} aria-label="Stops" beforeCommit={guard} onChange={change}/>);
  const field=screen.getByRole("button",{name:"Stops"});
  fireEvent.click(field);
  fireEvent.click(await screen.findByRole("option",{name:"b"}));
  fireEvent.keyDown(screen.getByRole("dialog"),{key:"Escape"});
  expect(field.textContent).toBe("a");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(field);
  const b=await screen.findByRole("option",{name:"b"});
  expect(b.getAttribute("aria-selected")).toBe("false");
  fireEvent.click(b);
  const confirm=within(screen.getByRole("dialog")).getByRole("button",{name:/确定|确认|confirm/i});
  const denied = createEvent.click(confirm);
  fireEvent(confirm, denied);
  await waitFor(()=>expect((confirm as HTMLButtonElement).disabled).toBe(false));
  expect(change).not.toHaveBeenCalled();
  const accepted = createEvent.click(confirm);
  fireEvent(confirm, accepted);
  await waitFor(()=>expect(field.textContent).toBe("a,b"));
  expect(change.mock.calls[0][0]).toEqual(["a","b"]);
  expect(guard.mock.calls.map(([, , context]) => context.event)).toEqual([denied, accepted]);
  expect(change.mock.calls[0][1]).toBe(accepted);
});

it("supports Escape in an immediate editor and resolves reading text from option labels", async()=>{
  const change=vi.fn();
  const props={editMode:"click" as const,value:0,options:[{value:0,label:"Zero"}],onChange:change,"aria-label":"Count"};
  const view=render(<Select {...props} defaultOpen/>);
  fireEvent.keyDown(await screen.findByRole("combobox"),{key:"Escape"});
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(change).not.toHaveBeenCalled();
  view.rerender(<Select {...props} readPretty renderRead={({value,text})=><span>{String(value)} / {text}</span>}/>);
  expect(screen.getByText("0 / Zero")).toBeTruthy();
  expect(screen.queryByRole("button")).toBeNull();
});

it("keeps a remote option inside the edit panel and retains its label after another query", async()=>{
  const loader=vi.fn(async(query:string)=>query==="city" ? [{value:1,label:"Harbor"}] : []);
  const change=vi.fn();
  render(<Select editMode="click" multiple aria-label="Stops" options={loader} searchDelay={0} onChange={change}/>);
  const field=screen.getByRole("button",{name:"Stops"});
  fireEvent.click(field);
  const input=await screen.findByRole("combobox");
  fireEvent.change(input,{target:{value:"city"}});
  const row=await screen.findByRole("option",{name:"Harbor"});
  expect(screen.getByRole("dialog").contains(row)).toBe(true);
  fireEvent.pointerDown(row);
  fireEvent.click(row);
  fireEvent.change(input,{target:{value:"other"}});
  await waitFor(()=>expect(loader).toHaveBeenLastCalledWith("other",expect.anything()));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button",{name:/确定|确认|confirm/i}));
  await waitFor(()=>expect(field.textContent).toBe("Harbor"));
  expect(change.mock.calls[0][0]).toEqual([1]);
});

it.each(["select", "cascader"] as const)("manages %s multi-selection inline and only commits confirmed draft changes", async kind => {
  const change = vi.fn();
  const clear = vi.fn();
  const options = [{value:"a",label:"Pier"}, {value:"b",label:"Harbor"}, {value:"c",label:"Dock",disabled:true}];
  const props = { editMode:"click" as const, multiple:true, defaultOpen:true, defaultValue:["a","b","c"], clearable:false,
    "aria-label":"Route", onChange:change, onClear:clear };
  render(kind === "select" ? <Select {...props} options={options} limit={4}/> :
    <Cascader {...props} options={options}/>);
  const panel = () => within(screen.getByRole("dialog", {name:"Route"}));
  const remove = (label:string) => panel().getByRole<HTMLButtonElement>("button", {name:"移除 " + label});
  const clearButton = () => panel().getByRole<HTMLButtonElement>("button", {name:/清空|清除/});
  expect(panel().getByRole("status").textContent).toBe(kind === "select" ? "已选 3 个 / 4" : "已选 3 个");
  expect(remove("Dock").disabled).toBe(true);
  fireEvent.click(remove("Pier"));
  expect(panel().queryByRole("button", {name:"移除 Pier"})).toBeNull();
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(screen.getByRole("dialog"), {key:"Escape"});
  fireEvent.click(screen.getByRole("button", {name:"Route"}));
  expect(remove("Pier").disabled).toBe(false);
  fireEvent.click(clearButton());
  expect(clear).toHaveBeenCalledOnce();
  expect(clearButton().disabled).toBe(true);
  expect(remove("Dock").disabled).toBe(true);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(panel().getByRole("button", {name:/确定|确认/}));
  await waitFor(() => expect(change.mock.calls[0]?.[0]).toEqual(["c"]));
  expect(screen.getByRole("button", {name:"Route"}).textContent).toBe("Dock");
});

it("submits an explicit undefined clear result in an immediate editor", async()=>{
  const change=vi.fn();
  render(<Select editMode="click" defaultOpen defaultValue="a" clearable emptyValue={()=>undefined}
    options={["a",""]} onChange={change}/>);
  fireEvent.click(within(await screen.findByRole("dialog")).getByRole("button",{name:/clear|清空|清除/i}));
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(change.mock.calls[0][0]).toBeUndefined();
});

it("keeps deferred reference text copyable while the named edit action owns activation and focus", async()=>{
  const view=render(<><label id="route">Route</label><Select editMode="dblclick" openTriggerTarget="icon" id="stop"
    aria-labelledby="route" defaultValue="North" options={["North","South"]}/></>);
  fireEvent.doubleClick(screen.getByText("North"));
  expect(screen.queryByRole("dialog")).toBeNull();
  const edit=screen.getByRole("button",{name:/Route/});
  expect(edit.id).toBe("stop");
  fireEvent.keyDown(edit,{key:"F2"});
  fireEvent.click(await screen.findByRole("option",{name:"South"}));
  await waitFor(()=>expect(screen.queryByRole("dialog")).toBeNull());
  expect(document.activeElement).toBe(edit);
  expect(screen.getByText("South")).toBeTruthy();
  view.rerender(<Select editMode="dblclick" openTriggerTarget="icon" id="stop" disabled defaultValue="North" options={["North"]}/>);
  expect(screen.getByRole("textbox").getAttribute("aria-disabled")).toBe("true");
  expect(screen.queryByRole("button")).toBeNull();
});

it("preserves committed choices across direct, reading and deferred modes without replaying changes", async () => {
  const update = vi.fn(), change = vi.fn();
  const options = [{value:"h",label:"Harbor"}, {value:"p",label:"Pier"}];
  const field = (editMode: "direct" | "click", readPretty = false) =>
    <Select aria-label="Stop" options={readPretty ? [] : options} defaultValue="h" editMode={editMode} readPretty={readPretty}
      onValueChange={update} onChange={change}/>;
  const view = render(field("direct"));
  fireEvent.keyDown(screen.getByRole("combobox"), {key:"Enter"});
  fireEvent.click(await screen.findByRole("option", {name:"Pier"}));
  view.rerender(field("direct", true));
  expect(screen.getByRole("group", {name:"Stop"}).textContent).toBe("Pier");
  view.rerender(field("click"));
  const trigger = screen.getByRole("button", {name:"Stop"});
  expect(trigger.textContent).toBe("Pier");
  fireEvent.click(trigger);
  fireEvent.click(await screen.findByRole("option", {name:"Harbor"}));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  view.rerender(field("direct"));
  fireEvent.keyDown(screen.getByRole("combobox"), {key:"Enter"});
  expect((await screen.findByRole("option", {name:"Harbor"})).getAttribute("aria-selected")).toBe("true");
  expect(update.mock.calls).toEqual([["p"], ["h"]]);
  expect(change.mock.calls.map(([value]) => value)).toEqual(["p","h"]);
});

it("keeps the custom native editor inside the deferred session and restores outer focus", async () => {
  const changed = vi.fn();
  render(<Select editMode="click" aria-label="Stop" defaultValue="Harbor" options={["Harbor", "Pier"]}
    onChange={changed} renderTrigger={({buttonProps,text}) => <button {...buttonProps}>{text}</button>}/>);
  const reference = screen.getByRole("button", {name:"Stop"});
  reference.focus();
  fireEvent.click(reference);
  const dialog = await screen.findByRole("dialog");
  const button = within(dialog).getByRole("combobox", {name:"Stop"});
  expect(document.activeElement).toBe(button);
  fireEvent.keyDown(button,{key:"Escape"});
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(reference);
  expect(changed).not.toHaveBeenCalled();
  fireEvent.click(reference);
  const reopened = within(await screen.findByRole("dialog")).getByRole("combobox", {name:"Stop"});
  fireEvent.keyDown(reopened,{key:"ArrowDown"});
  fireEvent.keyDown(reopened,{key:"Enter"});
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(changed).toHaveBeenCalledTimes(1);
  expect(changed.mock.calls[0][0]).toBe("Pier");
  expect(reference.textContent).toBe("Pier");
  expect(document.activeElement).toBe(reference);
});
