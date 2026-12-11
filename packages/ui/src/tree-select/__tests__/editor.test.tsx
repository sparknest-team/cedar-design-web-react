import { createRef } from "react";
import { Form, type FormInstance } from "../../form";
import {act,cleanup,fireEvent,render,waitFor,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {ConfigProvider} from "../../config-provider";
import {FormFieldContext} from "../../form/context";
import {TreeSelect} from "../TreeSelect";
afterEach(cleanup);
const data = [{value:1,label:"North"},{value:2,label:"South"}];

it("clears only the popup search and restores the selected node", () => {
  const onChange = vi.fn(), onClear = vi.fn(), onSearch = vi.fn();
  const view = render(<TreeSelect editMode="click" open filterable clearable={false}
    data={data} value={1} onChange={onChange} onClear={onClear} onSearch={onSearch} />);
  const popup = within(view.getByRole("dialog"));
  const input = popup.getByRole<HTMLInputElement>("combobox");
  fireEvent.change(input, {target: {value: "South"}});
  expect(popup.queryByRole("treeitem", {name: "North"})).toBeNull();
  fireEvent.click(popup.getByRole("button", {name: "清空搜索"}));
  expect(input.value).toBe("");
  expect(document.activeElement).toBe(input);
  expect(popup.getByRole("treeitem", {name: "North"}).getAttribute("aria-selected")).toBe("true");
  expect(onSearch.mock.calls.map(([query]) => query)).toEqual(["South", ""]);
  expect(onClear).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
});

it("restarts a popup root request with the empty query and rejects a stale clear after disabling", async () => {
  const requests: {query: string; signal: AbortSignal}[] = [];
  const loader = (query: string, {signal}: {signal: AbortSignal}) => {
    requests.push({query, signal});
    return query ? new Promise<typeof data>(() => {}) : data;
  };
  const view = render(<fieldset><TreeSelect editMode="click" open filterable data={loader} /></fieldset>);
  await act(async () => {});
  const input = view.getByRole("combobox");
  fireEvent.change(input, {target: {value: "South"}});
  await act(async () => { fireEvent.click(view.getByRole("button", {name: "清空搜索"})); });
  expect(requests.map(job => job.query)).toEqual(["", "South", ""]);
  expect(requests[1].signal.aborted).toBe(true);
  fireEvent.change(input, {target: {value: "North"}});
  const clear = view.getByRole("button", {name: "清空搜索"});
  await act(async () => {
    view.container.querySelector("fieldset")!.disabled = true;
    fireEvent.click(clear);
  });
  expect(requests.map(job => job.query)).toEqual(["", "South", "", "North"]);
  expect(requests[3].signal.aborted).toBe(true);
});

it("clears the popup selection list without removing a disabled saved node", async () => {
  const change = vi.fn(), clear = vi.fn();
  const view = render(<TreeSelect editMode="click" defaultOpen multiple needConfirm labelInValue
    data={[...data,{value:3,label:"Closed depot",disabled:true}]}
    value={[{value:1,label:"North"},{value:3,label:"Closed depot"}]} onChange={change} onClear={clear} />);
  const popup = within(view.getByRole("dialog"));
  expect(popup.getByRole<HTMLButtonElement>("button", {name:/移除 Closed depot|Remove Closed depot/}).disabled).toBe(true);
  const clearSelection = popup.getByRole<HTMLButtonElement>("button", {name:"清空"});
  fireEvent.click(clearSelection);
  expect(clear).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  expect(clearSelection.disabled).toBe(true);
  expect(popup.queryByRole("button", {name:/移除 North|Remove North/})).toBeNull();
  expect(popup.getByRole("button", {name:/移除 Closed depot|Remove Closed depot/})).toBeTruthy();

  fireEvent.click(popup.getByRole("button", {name:"确定"}));
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith([{value:3,label:"Closed depot"}]));
});

it("does not retain rejected nodes after an immediate popup selection", async () => {
  const change = vi.fn();
  const guard = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const view = render(<TreeSelect data={data} editMode="click" defaultOpen multiple needConfirm={false}
    defaultValue={[1]} beforeCommit={guard} onChange={change} aria-label="Depot" />);
  const popup = within(view.getByRole("dialog", {name:"Depot"}));
  const south = await popup.findByText("South");
  await act(async () => fireEvent.click(south));
  expect(change).not.toHaveBeenCalled();
  expect(popup.queryByRole("button", {name:/移除 South|Remove South/})).toBeNull();

  await act(async () => fireEvent.click(south));
  expect(guard.mock.calls.map(([change]) => change.value)).toEqual([[1, 2], [1, 2]]);
  expect(change).toHaveBeenCalledExactlyOnceWith([1, 2]);
  expect(view.queryByRole("dialog")).toBeNull();
});

it("closes quietly when confirmation restores the same saved labeled node", async () => {
  const guard = vi.fn(() => true), change = vi.fn();
  const view = render(<TreeSelect data={data} editMode="click" defaultOpen multiple needConfirm labelInValue
    value={[{value:1,label:"North"}]} beforeCommit={guard} onChange={change} aria-label="Depot" />);
  const popup = within(view.getByRole("dialog", {name:"Depot"}));
  fireEvent.click(popup.getByRole("button", {name:/移除 North|Remove North/}));
  fireEvent.click(await popup.findByText("North"));
  await act(async () => fireEvent.click(popup.getByRole("button", {name:"确定"})));
  expect(guard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(view.queryByRole("dialog")).toBeNull();
});

it.each([
  {retainInputValue: true, restored: "Sou", queries: [["Sou"]]},
  {retainInputValue: false, restored: "", queries: [["Sou"], [""]]},
])("keeps query state in the controlled editor across a close request and reopen (retain: $retainInputValue)", async ({retainInputValue, restored, queries}) => {
  const change = vi.fn();
  const requestOpen = vi.fn();
  const changeQuery = vi.fn();
  const draw = (open: boolean) => <TreeSelect data={data} editMode="click" open={open} filterable
    retainInputValue={retainInputValue} aria-label="Depot" defaultValue={1} needConfirm
    onOpenChange={requestOpen} onInputValueChange={changeQuery} onChange={change} />;
  const view = render(draw(true));
  const input = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input, {target: {value: "Sou"}});
  fireEvent.keyDown(input, {key: "Escape"});
  expect(requestOpen).toHaveBeenCalledExactlyOnceWith(false);
  expect(input.value).toBe("Sou");
  expect(changeQuery.mock.calls).toEqual([["Sou"]]);

  view.rerender(draw(false));
  await waitFor(() => expect(view.queryByRole("dialog")).toBeNull());
  view.rerender(draw(true));
  expect((view.getByRole("combobox") as HTMLInputElement).value).toBe(restored);
  expect(changeQuery.mock.calls).toEqual(queries);
  expect(change).not.toHaveBeenCalled();
});

it("clears a multi-select popup query after choosing without committing its draft or launching another search", async () => {
  const changeQuery = vi.fn();
  const search = vi.fn();
  const change = vi.fn();
  const view = render(<TreeSelect data={data} editMode="click" defaultOpen multiple filterable needConfirm
    defaultValue={[1]} onInputValueChange={changeQuery} onSearch={search} onChange={change} />);
  const popup = within(view.getByRole("dialog"));
  const input = popup.getByRole<HTMLInputElement>("combobox");
  fireEvent.change(input, {target: {value: "Sou"}});
  await popup.findByText("South");
  const confirm = popup.getByRole("button", {name: "确定"});
  fireEvent.blur(input, {relatedTarget: confirm});
  expect(input.value).toBe("Sou");
  fireEvent.focus(input, {relatedTarget: confirm});
  fireEvent.keyDown(input, {key: "End"});
  fireEvent.keyDown(input, {key: "Enter"});
  expect(input.value).toBe("");
  expect(changeQuery.mock.calls).toEqual([["Sou"], [""]]);
  expect(search.mock.calls).toEqual([["Sou"]]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(confirm);
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith([1, 2]));
});

it("discards the draft on Escape and changes the form only on confirmation", async () => {
  const update = vi.fn(), change = vi.fn(), notify = vi.fn();
  const view = render(<FormFieldContext.Provider value={{editMode:"dblclick",notify}}>
    <TreeSelect data={data} defaultValue={1} onValueChange={update} onChange={change} aria-label="Depot" needConfirm/>
  </FormFieldContext.Provider>);
  const trigger = view.getByRole("button",{name:"Depot"});
  fireEvent.click(trigger);
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.doubleClick(trigger);
  fireEvent.click(await view.findByText("South"));
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(view.getByRole("combobox"),{key:"Escape"});
  expect(view.queryByRole("dialog")).toBeNull();
  expect(trigger.textContent).toBe("North");
  expect(update).not.toHaveBeenCalled();
  fireEvent.doubleClick(trigger);
  fireEvent.click(await view.findByText("South"));
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button",{name:"确定"}));
  await waitFor(() => expect(trigger.textContent).toBe("South"));
  expect(update).toHaveBeenCalledExactlyOnceWith(2);
  expect(update).toHaveBeenCalledBefore(change);
  expect(change).toHaveBeenCalledExactlyOnceWith(2);
  expect(notify.mock.calls.filter(([kind]) => kind === "change")).toHaveLength(1);
});
it("commits a keyboard selection immediately and applies the configured clear value", async () => {
  const change = vi.fn();
  const view = render(<TreeSelect editMode="click" data={data} defaultValue={1} labelInValue
    emptyValue={null} clearable aria-label="Depot" onChange={change}/>);
  const trigger = view.getByRole("button",{name:"Depot"});
  fireEvent.click(trigger);
  const field = await view.findByRole("combobox");
  fireEvent.keyDown(field,{key:"End"});
  fireEvent.keyDown(field,{key:"Enter"});
  await waitFor(() => expect(change).toHaveBeenCalledWith({value:2,label:"South"}));
  fireEvent.click(trigger);
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button",{name:"清空"}));
  await waitFor(() => expect(change).toHaveBeenLastCalledWith(null));
  expect(view.queryByRole("dialog")).toBeNull();
});

it("keeps a rejected draft open for retry and cancels a pending guard after external replacement", async () => {
  const change = vi.fn();
  const guard = vi.fn<NonNullable<import("../TreeSelect").TreeSelectProps["beforeCommit"]>>();
  guard.mockResolvedValueOnce(false).mockImplementationOnce(() => new Promise(() => {}));
  const field = (value:number) => <TreeSelect editMode="click" data={data} value={value}
    needConfirm beforeCommit={guard} aria-label="Depot" onChange={change}/>;
  const view = render(field(1));
  fireEvent.click(view.getByRole("button",{name:"Depot"}));
  fireEvent.click(await view.findByText("South"));
  const confirm = view.getByRole("button",{name:"确定"}) as HTMLButtonElement;
  fireEvent.click(confirm);
  await waitFor(() => expect(confirm.disabled).toBe(false));
  expect(guard.mock.calls[0][0]).toEqual({value:2,previousValue:1});
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(confirm);
  expect(confirm.disabled).toBe(true);
  const signal = guard.mock.calls[1][2].signal;
  view.rerender(field(2));
  await waitFor(() => expect(signal.aborted).toBe(true));
  expect(view.queryByRole("dialog")).toBeNull();
  expect(change).not.toHaveBeenCalled();
});

it("prevents confirmation while loading and resumes with the original draft", async () => {
  const change = vi.fn();
  const field = (loading:boolean) => <TreeSelect defaultOpen editMode="click" defaultValue={1}
    data={data} needConfirm loading={loading} onChange={change}/>;
  const view = render(field(false));
  fireEvent.click(await view.findByText("South"));
  view.rerender(field(true));
  expect(view.queryByRole("tree")).toBeNull();
  const confirm = view.getByRole("button",{name:"确定"}) as HTMLButtonElement;
  expect(confirm.disabled).toBe(true);
  fireEvent.click(confirm);
  expect(change).not.toHaveBeenCalled();
  view.rerender(field(false));
  fireEvent.click(confirm);
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith(2));
});

it("renders the configured empty state for this editor and gives local content precedence", () => {
  const view = render(<ConfigProvider renderEmpty={({component}) => "No matches for "+component}>
    <TreeSelect defaultOpen editMode="click" header="Sites" showHeaderOnEmpty/>
  </ConfigProvider>);
  expect(view.getByText("No matches for tree-select")).toBeTruthy();
  expect(view.getByText("Sites")).toBeTruthy();
  view.rerender(<ConfigProvider renderEmpty={() => "Global"}>
    <TreeSelect defaultOpen editMode="click" empty={<span>Local empty message</span>}/>
  </ConfigProvider>);
  expect(view.getByText("Local empty message")).toBeTruthy();
  expect(view.queryByText("Global")).toBeNull();
});

const draftNodes = [...data, { value: 3, label: "West" }, { value: 4, label: "Locked", disabled: true }];

it.each([{ multiple: true }, { treeCheckable: true }])("combines tag removals and tree changes in one %j draft", async mode => {
  const onValueChange = vi.fn();
  const onChange = vi.fn();
  const view = render(<TreeSelect {...mode} data={draftNodes} editMode="click" defaultOpen needConfirm
    defaultValue={[1, 2, 4]} labelInValue aria-label="Depot"
    onValueChange={onValueChange} onChange={onChange} />);
  const popup = within(view.getByRole("dialog"));
  const north = popup.getByRole("button", { name: "移除 North" });
  const south = popup.getByRole("button", { name: "移除 South" });
  const west = popup.getByRole("treeitem", { name: "West" });
  const confirm = popup.getByRole("button", { name: "确定" });

  await act(async () => {
    fireEvent.click(north);
    fireEvent.click(south);
    fireEvent.click(west);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(confirm);
  });
  const expected = [{ value: 4, label: "Locked" }, { value: 3, label: "West" }];
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(expected);
  expect(onChange).toHaveBeenCalledExactlyOnceWith(expected);
  expect(onValueChange).toHaveBeenCalledBefore(onChange);
});

it("removes the latest remaining tag on each Backspace before confirming", async () => {
  const change = vi.fn();
  const view = render(<TreeSelect multiple data={draftNodes} editMode="click" defaultOpen
    defaultValue={[1, 2, 4]} aria-label="Depot" onChange={change} />);
  const popup = within(view.getByRole("dialog"));
  const input = popup.getByRole("combobox");
  const confirm = popup.getByRole("button", { name: "确定" });

  await act(async () => {
    fireEvent.keyDown(input, { key: "Backspace" });
    fireEvent.keyDown(input, { key: "Backspace" });
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(confirm);
  });
  expect(change).toHaveBeenCalledExactlyOnceWith([4]);
});

it("keeps TreeSelect form feedback associated with the focused editor across DOM roots", async () => {
  const form = createRef<FormInstance>();
  const host = document.body.appendChild(document.createElement("div"));
  const shadow = host.attachShadow({ mode: "closed" });
  const container = shadow.appendChild(document.createElement("div"));
  const popup = document.body.appendChild(document.createElement("div"));
  const hint = popup.appendChild(document.createElement("p"));
  hint.id = "depot-search-hint";
  const model = { depot: [] };
  const field = (help?: string) => <Form ref={form} model={model}>
    <Form.Item field="depot" label="Depot" help={help}>
      <TreeSelect data={data} editMode="click" open multiple filterable needConfirm
        aria-label="Depot" aria-describedby={hint.id} popupContainer={popup} />
    </Form.Item>
  </Form>;
  const view = render(field("Select a receiving depot"), { container });
  try {
    const dialog = within(popup).getByRole("dialog", { name: "Depot" });
    const search = within(dialog).getByRole("combobox", { name: "Depot" });
    const node = within(dialog).getByRole("treeitem", { name: "North" });
    const description = dialog.getAttribute("aria-describedby")!;
    const feedbackId = description.split(" ")[1];
    expect(document.getElementById(feedbackId)?.textContent).toBe("Select a receiving depot");
    expect(search.getAttribute("aria-describedby")).toBe(description);
    expect(node.hasAttribute("aria-describedby")).toBe(false);

    await act(async () => { form.current!.setFields({ depot: { message: "This depot is closed" } }); });
    expect(search.getAttribute("aria-describedby")).toBe(description);
    expect(document.getElementById(feedbackId)?.textContent).toBe("This depot is closed");
    await act(async () => { form.current!.clearValidate(); });
    view.rerender(field());
    expect(search.getAttribute("aria-describedby")).toBe(hint.id);
    expect(document.getElementById(feedbackId)).toBeNull();
  } finally {
    view.unmount();
    host.remove();
    popup.remove();
  }
});
