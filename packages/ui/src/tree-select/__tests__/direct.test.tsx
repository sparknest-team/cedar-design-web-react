import { createPortal, flushSync } from "react-dom";
import { useState } from "react";
import { ConfigProvider } from "../../config-provider";
import { InputGroup } from "../../input";
import TreeSelect from "..";
import {act,cleanup,fireEvent,render,waitFor} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {DirectTreeSelect} from "../DirectTreeSelect";
afterEach(cleanup);

it("closes a portaled tree when the fieldset is disabled and ignores a stale row", async () => {
  const change = vi.fn(), open = vi.fn();
  const view = render(<fieldset>
    <legend><TreeSelect aria-label="Legend tree" data={[{value:"c",label:"Central"}]}/></legend>
    <TreeSelect aria-label="Delivery" data={data} defaultOpen popupContainer={document.body}
      onValueChange={change} onOpenChange={open}/>
  </fieldset>);
  const fieldset = view.container.querySelector("fieldset")!;
  const field = view.getByRole("combobox", {name:"Delivery"});
  const north = view.getByText("North");
  expect(fieldset.contains(north)).toBe(false);
  await act(async () => {
    fieldset.disabled = true;
    fireEvent.click(north);
  });
  expect(change).not.toHaveBeenCalled();
  expect(open.mock.calls).toEqual([[false]]);
  expect(field.getAttribute("aria-expanded")).toBe("false");
  await act(async () => { fieldset.disabled = false; });
  expect(field.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(field);
  fireEvent.click(view.getByText("South"));
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith("s"));

  await act(async () => { fieldset.disabled = true; });
  const legend = view.getByRole("combobox", {name:"Legend tree"});
  expect(legend.matches(":disabled")).toBe(false);
  fireEvent.click(legend);
  expect(view.getByText("Central")).toBeTruthy();
});

const data = [{value:0,label:"North"},{value:"s",label:"South"},{value:"x",label:"Locked",disabled:true}];
it("keeps the popup and selection unchanged when a tree row action is activated", async () => {
  const select = vi.fn(), action = vi.fn();
  const view = render(<TreeSelect data={data} defaultOpen onValueChange={select}
    renderTreeExtra={node => node.value === 0 && <button type="button" onClick={action}>Stock details</button>}/>);
  const input = view.getByRole("combobox");
  const details = await view.findByRole("button", {name: "Stock details"});

  await act(async () => { fireEvent.click(details); });

  expect(action).toHaveBeenCalledOnce();
  expect(select).not.toHaveBeenCalled();
  expect(input.getAttribute("aria-expanded")).toBe("true");
  await act(async () => { fireEvent.click(view.getByText("North")); });
  expect(select).toHaveBeenCalledExactlyOnceWith(0);
  expect(input.getAttribute("aria-expanded")).toBe("false");
});

it.each([false, true])("reports the final labeled proposal after removing two tags (controlled=%s)", async controlled => {
  const changed = vi.fn();
  const initial = [
    { value: 0, label: "Northern depot" },
    { value: "s", label: "Southern depot" },
    { value: "x", label: "Reserved depot" },
  ];
  const view = render(<TreeSelect data={data} multiple labelInValue editMode="direct" onValueChange={changed}
    {...(controlled ? { value: initial } : { defaultValue: initial })} />);
  const north = view.getByRole("button", { name: /Northern depot/ });
  const south = view.getByRole("button", { name: /Southern depot/ });
  act(() => {
    fireEvent.click(north);
    fireEvent.click(south);
  });
  expect(changed).not.toHaveBeenCalled();
  const last = controlled
    ? [{ value: 0, label: "North" }, { value: "x", label: "Locked" }]
    : [initial[2]];
  await waitFor(() => expect(changed.mock.calls.map(([value]) => value)).toEqual([last, last]));
  expect(view.queryByRole("button", { name: /Northern depot/ }) !== null).toBe(controlled);
  expect(view.queryByRole("button", { name: /Southern depot/ }) !== null).toBe(controlled);
  expect(view.getByText("Reserved depot")).toBeTruthy();
});

it("reports clearing before the deferred value update and drops queued updates on unmount", async () => {
  const calls: unknown[] = [];
  const draw = () => <TreeSelect data={data} multiple defaultValue={[0, "x"]} clearable
    onClear={() => calls.push("clear")} onValueChange={value => calls.push(value)} />;
  const view = render(draw());
  fireEvent.click(view.getByRole("button", { name: "清空" }));
  expect(calls).toEqual(["clear"]);
  await waitFor(() => expect(calls).toEqual(["clear", ["x"]]));
  fireEvent.click(view.getByRole("button", { name: "清空" }));
  view.unmount();
  await Promise.resolve();
  expect(calls).toEqual(["clear", ["x"], "clear"]);
});

it("reports an explicit empty value while retaining locked tags", async () => {
  const changed = vi.fn();
  const emptyValue = vi.fn(() => null);
  const view = render(<TreeSelect data={data} multiple defaultValue={[0, "x"]} clearable
    emptyValue={emptyValue} onValueChange={changed} />);
  fireEvent.click(view.getByRole("button", { name: "清空" }));
  expect(changed).not.toHaveBeenCalled();
  expect(view.queryByText("North")).toBeNull();
  expect(view.getByText("Locked")).toBeTruthy();
  await waitFor(() => expect(changed).toHaveBeenCalledExactlyOnceWith(null));
  expect(emptyValue).toHaveBeenCalledOnce();
});

it.each([{multiple:true},{treeCheckable:true}])("removes the last removable labeled choice with Backspace in %j mode", async mode => {
  const onValueChange = vi.fn(), onOpenChange = vi.fn(), onClear = vi.fn();
  const view = render(<TreeSelect data={data} {...mode} editMode="direct" labelInValue aria-label="Depot"
    defaultValue={[0,"s","x"]} onValueChange={onValueChange} onOpenChange={onOpenChange} onClear={onClear}/>);
  const field = view.getByRole("combobox",{name:"Depot"});
  expect(fireEvent.keyDown(field,{key:"Backspace"})).toBe(false);
  await waitFor(() => expect(onValueChange).toHaveBeenCalledExactlyOnceWith([{value:0,label:"North"},{value:"x",label:"Locked"}]));
  fireEvent.keyDown(field,{key:"Backspace"});
  await waitFor(() => expect(onValueChange).toHaveBeenLastCalledWith([{value:"x",label:"Locked"}]));
  expect(fireEvent.keyDown(field,{key:"Backspace"})).toBe(true);
  await waitFor(() => expect(onValueChange).toHaveBeenCalledTimes(2));
  expect(onOpenChange).not.toHaveBeenCalled();
  expect(onClear).not.toHaveBeenCalled();
});

it("leaves selected values intact during search, composition, loading and cancelled keyboard actions", async () => {
  const onChange = vi.fn();
  const field = (props = {}) => <TreeSelect data={data} filterable multiple aria-label="Depot"
    defaultValue={[0]} onChange={onChange} {...props}/>;
  const view = render(field({inputValue:"North"}));
  const control = view.getByRole("combobox",{name:"Depot"});
  fireEvent.keyDown(control,{key:"Backspace"});
  view.rerender(field({loading:true}));
  fireEvent.keyDown(control,{key:"Backspace"});
  view.rerender(field({readOnly:true}));
  fireEvent.keyDown(control,{key:"Backspace"});
  view.rerender(field({onKeyDown:(event:React.KeyboardEvent<HTMLInputElement>) => event.preventDefault()}));
  fireEvent.keyDown(control,{key:"Backspace"});
  view.rerender(field());
  fireEvent.compositionStart(control);
  fireEvent.keyDown(control,{key:"Backspace"});
  fireEvent.compositionEnd(control);
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.keyDown(control,{key:"Backspace"});
  await waitFor(() => expect(onChange).toHaveBeenCalledExactlyOnceWith([]));
});

it("opens and closes the loading panel from the line-mode trigger", async () => {
  const onOpenChange = vi.fn(), onChange = vi.fn();
  const view = render(<TreeSelect data={data} editMode="direct" placeholder="Choose a depot"
    loading loadingMode="line" renderLoader={() => "Waiting for depots"} onOpenChange={onOpenChange} onChange={onChange}/>);
  const button = view.getByRole("button",{name:"Choose a depot"});
  expect(button).toHaveProperty("disabled",false);
  fireEvent.click(button);
  await view.findByText("Waiting for depots");
  expect(button.getAttribute("aria-expanded")).toBe("true");
  fireEvent.click(button);
  expect(onOpenChange.mock.calls).toEqual([[true],[false]]);
  expect(onChange).not.toHaveBeenCalled();
});

it("proposes a labeled single selection while leaving the controlled field unchanged", async () => {
  const change = vi.fn();
  const view = render(<DirectTreeSelect data={data} value={0} onChange={change} labelInValue aria-label="Depot"/>);
  const input = view.getByRole("combobox",{name:"Depot"}) as HTMLInputElement;
  fireEvent.click(input);
  const tree = await view.findByRole("tree");
  expect(input.getAttribute("aria-controls")).toBe(tree.id);
  fireEvent.click(view.getByText("South"));
  await waitFor(() => expect(change).toHaveBeenCalledWith({value:"s",label:"South"}));
  expect(input.value).toBe("North");
  expect(input.getAttribute("aria-expanded")).toBe("false");
});
it("keeps the multi-select panel open and preserves locked selections on clear", async () => {
  const change = vi.fn(), clear = vi.fn();
  const view = render(<DirectTreeSelect data={data} defaultValue={["x"]} multiple clearable onClear={clear} onChange={change}/>);
  const field = view.getByRole("combobox");
  fireEvent.click(field);
  const tree = await view.findByRole("tree");
  fireEvent.click(tree.querySelector('[data-key="0"]')!);
  await waitFor(() => expect(change).toHaveBeenLastCalledWith(["x",0]));
  expect(field.getAttribute("aria-expanded")).toBe("true");
  fireEvent.click(view.getByRole("button",{name:"清空"}));
  await waitFor(() => expect(change).toHaveBeenLastCalledWith(["x"]));
  expect(clear).toHaveBeenCalledOnce();
});
it("disconnects the combobox from the tree when a search has no matching rows", async () => {
  const view = render(<DirectTreeSelect data={data} filterable empty={<span>No matches</span>}/>);
  const field = view.getByRole("combobox");
  fireEvent.change(field,{target:{value:"missing"}});
  await view.findByText("No matches");
  await waitFor(() => expect(field.hasAttribute("aria-controls")).toBe(false));
});

function activeKey(field: HTMLElement) {
  const id = field.getAttribute("aria-activedescendant");
  return id ? field.ownerDocument.getElementById(id)?.getAttribute("data-key") : undefined;
}

it("commits the last enabled row reached by a batch of navigation keys", async () => {
  const change = vi.fn();
  const available = [...data, {value:"east",label:"East"}];
  const view = render(<DirectTreeSelect data={available} onChange={change}/>);
  const field = view.getByRole("combobox");
  fireEvent.click(field);
  await waitFor(() => expect(activeKey(field)).toBe("0"));
  act(() => {
    for (const key of ["ArrowDown", "ArrowDown", "Enter"]) {
      field.dispatchEvent(new KeyboardEvent("keydown", {key, bubbles:true, cancelable:true}));
    }
  });
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith("east"));
});

it("keeps focus on the field while wrapping past disabled nodes and committing with Enter", async () => {
  const change = vi.fn();
  const view = render(<DirectTreeSelect data={data} defaultValue="s" onChange={change}/>);
  const field = view.getByRole("combobox");
  field.focus();
  fireEvent.keyDown(field,{key:"ArrowDown"});
  await waitFor(() => expect(activeKey(field)).toBe("s"));
  fireEvent.keyDown(field,{key:"ArrowDown"});
  expect(activeKey(field)).toBe("0");
  fireEvent.keyDown(field,{key:"ArrowUp"});
  expect(activeKey(field)).toBe("s");
  fireEvent.keyDown(field,{key:"Home"});
  expect(activeKey(field)).toBe("0");
  fireEvent.keyDown(field,{key:"End"});
  expect(activeKey(field)).toBe("s");
  fireEvent.keyDown(field,{key:"Home"});
  fireEvent.keyDown(field,{key:"Enter",isComposing:true});
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(field,{key:"Enter"});
  await waitFor(() => expect(change).toHaveBeenCalledWith(0));
  expect(field.getAttribute("aria-expanded")).toBe("false");
  expect(activeKey(field)).toBeUndefined();
  expect(field.ownerDocument.activeElement).toBe(field);
});

it("activates the matching child when filtering keeps its ancestor visible", async () => {
  const change = vi.fn();
  const options = [{value:"parent", label:"Region", children:[{value:"child",label:"Depot"}]}];
  const view = render(<DirectTreeSelect data={options} filterable onChange={change}/>);
  const field = view.getByRole("combobox");
  fireEvent.change(field,{target:{value:"dep"}});
  await waitFor(() => expect(activeKey(field)).toBe("child"));
  fireEvent.keyDown(field,{key:"Enter"});
  await waitFor(() => expect(change).toHaveBeenCalledWith("child"));
});

it("expands a non-checkable branch on Enter and navigates the tree in RTL", async () => {
  const change = vi.fn();
  const options = [{value:"group",label:"Group",disableCheckbox:true,children:[{value:"item",label:"Item"}]}];
  const view = render(<DirectTreeSelect data={options} treeCheckable treeProps={{defaultExpandAll:false}} onChange={change}/>);
  const field = view.getByRole("combobox");
  field.style.direction = "rtl";
  fireEvent.keyDown(field,{key:"Enter"});
  await waitFor(() => expect(activeKey(field)).toBe("group"));
  fireEvent.keyDown(field,{key:"Enter"});
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(field,{key:"ArrowLeft"});
  expect(activeKey(field)).toBe("item");
  fireEvent.keyDown(field,{key:"ArrowRight"});
  expect(activeKey(field)).toBe("group");
  fireEvent.keyDown(field,{key:"ArrowLeft"});
  fireEvent.keyDown(field,{key:"Enter"});
  await waitFor(() => expect(change).toHaveBeenCalledWith(["item"]));
});

it("reveals an offscreen selection and commits the last virtual row from the field", async () => {
  const options = Array.from({length:80}, (_,value) => ({value,label:"Depot "+value}));
  const change = vi.fn();
  const view = render(<DirectTreeSelect data={options} defaultValue={58} onChange={change}
    treeProps={{virtualListProps:{height:90,estimatedSize:30,fixedSize:true,buffer:0}}}/>);
  const field = view.getByRole("combobox");
  field.focus();
  fireEvent.keyDown(field,{key:"ArrowDown"});
  await waitFor(() => expect(activeKey(field)).toBe("58"));
  expect(view.getAllByRole("treeitem")).toHaveLength(3);
  fireEvent.keyDown(field,{key:"End"});
  await waitFor(() => expect(activeKey(field)).toBe("79"));
  expect(field.ownerDocument.activeElement).toBe(field);
  fireEvent.keyDown(field,{key:"Enter"});
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith(79));
});

const virtualGeometry = { height: 90, estimatedSize: 30, fixedSize: true, buffer: 0 };
const depots = Array.from({ length: 80 }, (_, value) => ({ value, label: "Depot " + value }));

it("reveals the selected row when reopening a retained virtual TreeSelect", async () => {
  const draw = (open: boolean) => <TreeSelect data={depots} value={58} open={open}
    triggerProps={{ unmountOnClose: false }} treeProps={{ virtualListProps: virtualGeometry }} />;
  const view = render(draw(true));
  const field = view.getByRole("combobox");
  await waitFor(() => expect(activeKey(field)).toBe("58"));
  const viewport = document.querySelector<HTMLElement>(".c-virtual-list")!;
  viewport.scrollTop = 0;
  fireEvent.scroll(viewport);
  expect(activeKey(field)).toBeUndefined();

  view.rerender(draw(false));
  view.rerender(draw(true));
  expect(document.querySelector(".c-virtual-list")).toBe(viewport);
  await waitFor(() => expect(activeKey(field)).toBe("58"));
  expect(viewport.scrollTop).toBeGreaterThan(0);
});

it("reveals the same active row after enabling virtualization or moving that row", async () => {
  const draw = (data: typeof depots, virtual: boolean) => <TreeSelect data={data} value={58} open
    treeProps={virtual ? { virtualListProps: virtualGeometry } : undefined} />;
  const view = render(draw(depots, false));
  const field = view.getByRole("combobox");
  await waitFor(() => expect(activeKey(field)).toBe("58"));
  view.rerender(draw(depots, true));
  await waitFor(() => expect(activeKey(field)).toBe("58"));
  const viewport = document.querySelector<HTMLElement>(".c-virtual-list")!;
  expect(viewport.scrollTop).toBeGreaterThan(0);

  viewport.scrollTop = 0;
  fireEvent.scroll(viewport);
  view.rerender(draw([...depots], true));
  expect(viewport.scrollTop).toBe(0);
  expect(activeKey(field)).toBeUndefined();

  const reordered = [...depots.filter(depot => depot.value !== 58), depots[58]];
  view.rerender(draw(reordered, true));
  await waitFor(() => expect(activeKey(field)).toBe("58"));
  expect(viewport.scrollTop).toBeGreaterThan(0);
});

it("moves the active descendant on hover and Enter commits the last enabled hovered row", async () => {
  const change = vi.fn();
  const view = render(<DirectTreeSelect data={data} onChange={change} defaultOpen/>);
  const field = view.getByRole("combobox");
  field.focus();
  const south = await view.findByRole("treeitem",{name:"South"});
  fireEvent.mouseEnter(south);
  expect(activeKey(field)).toBe("s");
  fireEvent.mouseEnter(view.getByRole("treeitem",{name:"Locked"}));
  expect(activeKey(field)).toBe("s");
  fireEvent.keyDown(field,{key:"Enter"});
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith("s"));
  expect(document.activeElement).toBe(field);
});

it("limits visible tags while retaining the hidden selections when a visible tag is removed", async () => {
  const change = vi.fn();
  const view = render(<DirectTreeSelect data={data} defaultValue={[0,"s","x"]} multiple maxTagCount={1} onChange={change}/>);
  expect(view.getByText("+2")).toBeTruthy();
  expect(view.queryByText("South")).toBeNull();
  fireEvent.click(view.getByRole("button", {name:/North/}));
  await waitFor(() => expect(change).toHaveBeenCalledWith(["s","x"]));
  expect(view.getByText("+1")).toBeTruthy();
  expect(view.getByText("South")).toBeTruthy();
});

it("keeps custom selection, field actions and search icons wired to the field", async () => {
  const change = vi.fn();
  const view = render(<DirectTreeSelect data={data} defaultValue="s" clearable filterable
    prefix="Region" suffix="Depot" renderSelected={() => "Chosen depot"}
    renderArrowIcon={({focus}) => focus ? "Focused arrow" : "Arrow"}
    renderSearchIcon={() => "Searching"} onChange={change}
    renderClearIcon={({buttonProps}) => <button {...buttonProps}>Remove depot</button>}/>);
  expect(view.getByText("Region")).toBeTruthy();
  expect(view.getByText("Depot")).toBeTruthy();
  expect(view.getByText("Chosen depot")).toBeTruthy();
  const input = view.getByRole("combobox");
  fireEvent.focus(input);
  fireEvent.click(view.getByText("Focused arrow"));
  await view.findByRole("tree");
  expect(view.getByText("Searching")).toBeTruthy();
  fireEvent.click(view.getByText("Remove depot"));
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith(undefined));
  expect(view.queryByText("Chosen depot")).toBeNull();
});

it("keeps custom loading content in the panel when the field uses a progress line", async () => {
  const props = {data, loading:true, open:true, loadingIcon:"Field wait", renderLoader:() => "Panel wait"};
  const view = render(<DirectTreeSelect {...props}/>);
  await view.findByText("Panel wait");
  expect(view.getByText("Field wait")).toBeTruthy();
  view.rerender(<DirectTreeSelect {...props} loadingMode="line"/>);
  expect(view.queryByText("Field wait")).toBeNull();
  expect(view.getByText("Panel wait")).toBeTruthy();
});

it("runs the individual label renderer only when the whole selection has no override", () => {
  const renderLabel = vi.fn((item:{label:string|number}) => "Depot " + item.label);
  const props = {data, defaultValue:"s", filterable:true, renderLabel};
  const view = render(<DirectTreeSelect {...props} renderSelected={() => "Override"}/>);
  expect(renderLabel).not.toHaveBeenCalled();
  view.rerender(<DirectTreeSelect {...props}/>);
  expect(view.getByText("Depot South")).toBeTruthy();
  fireEvent.change(view.getByRole("combobox"),{target:{value:"North"}});
  expect(view.queryByText("Depot South")).toBeNull();
});

it("delegates portal navigation to the field and leaves selection unchanged for panel-root key events", async () => {
  const change = vi.fn();
  const nodes = [{value:"group", label:"Group", children:[{value:"child", label:"Child"}]}];
  const fieldTree = (dir: "rtl" | "ltr") => <ConfigProvider dir={dir}>
    {createPortal(<TreeSelect editMode="direct" data={nodes} onChange={change}
      treeProps={{defaultExpandAll:false}} />, document.body)}
  </ConfigProvider>;
  const view = render(fieldTree("rtl"));
  const field = view.getByRole("combobox");
  field.focus();
  fireEvent.keyDown(field, {key:"ArrowDown"});
  await waitFor(() => expect(activeKey(field)).toBe("group"));
  fireEvent.keyDown(field, {key:"ArrowLeft"});
  fireEvent.keyDown(field, {key:"ArrowLeft"});
  expect(activeKey(field)).toBe("child");
  expect(fireEvent.keyDown(view.getByRole("tree"), {key:"Enter"})).toBe(true);
  expect(change).not.toHaveBeenCalled();
  view.rerender(fieldTree("ltr"));
  fireEvent.keyDown(field, {key:"ArrowLeft"});
  expect(activeKey(field)).toBe("group");
  expect(document.activeElement).toBe(field);
});

it("clears the old default when a controlled value is released", async () => {
  const onValueChange = vi.fn();
  const props = { data, defaultValue: 0, onValueChange, "aria-label": "Depot" };
  const view = render(<TreeSelect {...props} value="s" />);
  const input = view.getByRole("combobox", { name: "Depot" }) as HTMLInputElement;
  expect(input.value).toBe("South");
  view.rerender(<TreeSelect {...props} value={undefined} />);
  expect(input.value).toBe("");
  expect(onValueChange).not.toHaveBeenCalled();
  fireEvent.keyDown(input, { key: "Enter" });
  const tree = await view.findByRole("tree");
  fireEvent.click(tree.querySelector('[data-key="0"]')!);
  await waitFor(() => expect(onValueChange.mock.calls).toEqual([[0]]));
  expect(input.value).toBe("North");
});

it("uses top-level size and selection over legacy tree props while retaining tree presentation", async () => {
  const nestedSelection = vi.fn();
  const view = render(<TreeSelect data={data} size="sm" value={0} open
    treeProps={{ size: "xl", selectedValues: ["s"], showLine: true, onSelect: nestedSelection }} />);
  const tree = await view.findByRole("tree");
  expect(tree.classList.contains("c-tree-size-sm")).toBe(true);
  expect(tree.classList.contains("c-tree-size-xl")).toBe(false);
  expect(tree.classList.contains("c-tree-show-line")).toBe(true);
  expect(tree.querySelector('[data-key="0"]')?.getAttribute("aria-selected")).toBe("true");
  fireEvent.click(tree.querySelector('[data-key="s"]')!);
  expect(nestedSelection).not.toHaveBeenCalled();
});

it("preserves the menu reopened by the selection's search reset callback", async () => {
  const changed = vi.fn(), visibility = vi.fn(), inputChanged = vi.fn();
  let reopened = false;
  function Owner() {
    const [open, setOpen] = useState(true);
    const [query, setQuery] = useState("Nor");
    return <TreeSelect editMode="direct" open={open} filterable inputValue={query} data={data}
      onValueChange={changed}
      onOpenChange={next => { visibility(next); setOpen(next); }}
      onInputValueChange={next => {
        inputChanged(next);
        if (next || reopened) { setQuery(next); return; }
        reopened = true;
        flushSync(() => setOpen(false));
        flushSync(() => { setQuery("Sou"); setOpen(true); });
      }} />;
  }
  const view = render(<Owner />);
  const north = await view.findByRole("treeitem", {name: "North"});
  await act(async () => { fireEvent.click(north); });
  expect(changed).toHaveBeenCalledExactlyOnceWith(0);
  expect(inputChanged).toHaveBeenCalledExactlyOnceWith("");
  expect(visibility).not.toHaveBeenCalled();
  const field = view.getByRole("combobox") as HTMLInputElement;
  expect(field.getAttribute("aria-expanded")).toBe("true");
  expect(field.value).toBe("Sou");

  const south = await view.findByRole("treeitem", {name: "South"});
  await act(async () => { fireEvent.click(south); });
  expect(changed.mock.calls).toEqual([[0], ["s"]]);
  expect(visibility).toHaveBeenCalledExactlyOnceWith(false);
  expect(field.getAttribute("aria-expanded")).toBe("false");
});

it.each([false, true])("rejects queued node actions after dismissal (controlled open: %s)", async controlled => {
  const changed = vi.fn(), requested = vi.fn();
  const view = render(<TreeSelect editMode="direct" defaultOpen open={controlled ? true : undefined}
    data={data} onValueChange={changed} onOpenChange={requested} triggerProps={{unmountOnClose:false}}/>);
  const field = view.getByRole("combobox");
  const south = view.getByRole("treeitem", {name:"South"});

  await act(async () => {
    fireEvent.keyDown(field, {key:"Escape"});
    fireEvent.keyDown(field, {key:"Enter"});
    fireEvent.click(south);
  });
  expect(requested.mock.calls).toEqual([[false]]);
  expect(changed).not.toHaveBeenCalled();
  expect(field.getAttribute("aria-expanded")).toBe(String(controlled));
  if (!controlled) {
    await act(async () => { fireEvent.click(south); });
    fireEvent.keyDown(field, {key:"ArrowDown"});
  }
  expect(changed).not.toHaveBeenCalled();
  await act(async () => { fireEvent.click(await view.findByRole("treeitem", {name:"South"})); });
  expect(changed).toHaveBeenCalledExactlyOnceWith("s");
});

it("prevents lazy expansion from retained nodes after dismissal", async () => {
  const loadMore = vi.fn(async () => {});
  const view = render(<TreeSelect editMode="direct" defaultOpen selectable="leaf" loadMore={loadMore}
    data={[{ value:"north", label:"North" }]} triggerProps={{unmountOnClose:false}}/>);
  const field = view.getByRole("combobox");
  const branch = view.getByRole("treeitem", {name:"North"});

  await act(async () => {
    fireEvent.keyDown(field, {key:"Escape"});
    fireEvent.keyDown(field, {key:"ArrowRight"});
    fireEvent.click(branch);
  });
  expect(field.getAttribute("aria-expanded")).toBe("false");
  fireEvent.click(branch);
  expect(loadMore).not.toHaveBeenCalled();

  fireEvent.keyDown(field, {key:"ArrowDown"});
  await act(async () => { fireEvent.click(await view.findByRole("treeitem", {name:"North"})); });
  expect(loadMore).toHaveBeenCalledOnce();
});

it("ignores a pending checkbox click and leaves checked values available on reopen", async () => {
  const changed = vi.fn();
  const view = render(<TreeSelect editMode="direct" defaultOpen treeCheckable data={data}
    onValueChange={changed} triggerProps={{unmountOnClose:false}}/>);
  const field = view.getByRole("combobox");
  const checkbox = () => view.getByRole("treeitem", {name:"South"}).querySelector('input[type="checkbox"]')!;
  const previous = checkbox();

  await act(async () => {
    fireEvent.keyDown(field, {key:"Escape"});
    fireEvent.click(previous);
  });
  expect(changed).not.toHaveBeenCalled();
  fireEvent.keyDown(field, {key:"ArrowDown"});
  await act(async () => { fireEvent.click(checkbox()); });
  expect(changed).toHaveBeenCalledExactlyOnceWith(["s"]);
});

it.each([
  ["direct", "remove"],
  ["direct", "disable"],
  ["direct", "reopen"],
  ["direct", "replace"],
  ["click", "remove"],
] as const)("keeps Enter on the current tree node in %s mode after %s", async (editMode, action) => {
  const changed = vi.fn();
  const north = { value: 0, label: "North" };
  const south = { value: "0", label: "South" };
  function Owner() {
    const [open, setOpen] = useState(true);
    const [revised, setRevised] = useState(false);
    const nodes = !revised || action === "reopen" ? [north, south]
      : action === "replace" ? [{ ...north, label: "North terminal" }, south]
      : action === "disable" ? [{ ...north, disabled: true }, south] : [south];
    return <TreeSelect editMode={editMode} open={open} onOpenChange={setOpen} data={nodes}
      labelInValue onValueChange={changed} onKeyDown={event => {
        if (event.key !== "Enter" || revised) return;
        if (action === "reopen") flushSync(() => setOpen(false));
        flushSync(() => { setOpen(true); setRevised(true); });
      }} />;
  }
  const view = render(<Owner />);
  const field = view.getByRole("combobox");
  act(() => field.focus());
  expect(document.getElementById(field.getAttribute("aria-activedescendant") ?? "")?.textContent).toBe("North");
  await act(async () => { fireEvent.keyDown(field, { key: "Enter" }); });
  expect(changed.mock.calls).toEqual(action === "replace" ? [[{ value: 0, label: "North terminal" }]] : []);
  expect(field.getAttribute("aria-expanded")).toBe(action === "replace" ? "false" : "true");
  expect(document.activeElement).toBe(field);
  if (action !== "replace") await act(async () => { fireEvent.keyDown(field, { key: "Enter" }); });
  const result = action === "replace" ? { value: 0, label: "North terminal" } : action === "reopen" ? north : south;
  expect(changed).toHaveBeenCalledExactlyOnceWith(result);
});

it.each(["replace", "lock", "fieldset", "unmount", "unchanged"] as const)(
  "keeps TreeSelect's current selection when its clear callback causes %s",
  async action => {
    const updated = vi.fn(), cleared = vi.fn();
    const emptyValue = vi.fn(() => {
      if (action === "fieldset") view.container.querySelector("fieldset")!.disabled = true;
      else flushSync(() => view.rerender(draw(true)));
      return null;
    });
    const draw = (revised: boolean) => <fieldset>
      {(!revised || action !== "unmount") && <TreeSelect editMode="direct" data={data} clearable labelInValue
        value={revised && action === "replace" ? { value: "s", label: "South" } : { value: 0, label: "North" }}
        readOnly={revised && action === "lock"} emptyValue={emptyValue} onValueChange={updated} onClear={cleared} />}
    </fieldset>;
    const view = render(draw(false));
    await act(async () => { fireEvent.click(view.getByRole("button", { name: /^(清空|Clear)$/i })); });
    expect(emptyValue).toHaveBeenCalledOnce();
    expect(updated.mock.calls).toEqual(action === "unchanged" ? [[null]] : []);
    expect(cleared).toHaveBeenCalledTimes(action === "unchanged" ? 1 : 0);
  },
);

it("defaults TreeSelect variant to outline, inherits InputGroup variant, and respects explicit overrides", () => {
  const view = render(<TreeSelect aria-label="Standalone" data={data} />);
  expect(view.getByRole("combobox", { name: "Standalone" }).closest(".c-field-decorator")?.classList.contains("c-field-decorator--variant-outline")).toBe(true);
  view.rerender(<InputGroup variant="filled">
    <TreeSelect aria-label="Inherited" data={data} />
    <TreeSelect aria-label="Explicit" variant="standard" data={data} />
  </InputGroup>);
  expect(view.getByRole("combobox", { name: "Inherited" }).closest(".c-field-decorator")?.classList.contains("c-field-decorator--variant-filled")).toBe(true);
  expect(view.getByRole("combobox", { name: "Explicit" }).closest(".c-field-decorator")?.classList.contains("c-field-decorator--variant-standard")).toBe(true);
});
