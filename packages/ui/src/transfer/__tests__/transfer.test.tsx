import {act,cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {createRef, useState} from "react";
import {flushSync} from "react-dom";
import {Transfer,type TransferInstance} from "..";
import { ConfigProvider } from "../../config-provider";
import { FormItem } from "../../form";
import type {TransferItem,TransferTargetItem} from "../types";
afterEach(cleanup);
const data:TransferItem[]=[
  {value:0,label:"Numeric",fixed:"left"},{value:"0",label:"String",fixed:"right"},
  {value:"a",label:"Alpha"},{value:"lock",label:"Required",required:true},{value:"disabled",label:"Disabled",disabled:true},
];
const base={sourceTitle:"Available",targetTitle:"Selected",clearText:"Clear",data};

it("reports direct source selections through both callbacks in order", () => {
  const report = vi.fn();
  const view = render(<Transfer {...base} defaultValue={[{value:"a"}]}
    onValueChange={value => report("model", value)} onChange={value => report("change", value)}/>);
  const numeric = view.getByRole("checkbox", {name:"Numeric"}) as HTMLInputElement;
  const string = view.getByRole("checkbox", {name:"String"}) as HTMLInputElement;
  fireEvent.click(numeric);
  fireEvent.click(string);
  const added = [{value:0, fixed:"left"}, {value:"a"}];
  const both = [...added, {value:"0", fixed:"right"}];
  expect(report.mock.calls).toEqual([
    ["model", added], ["change", added], ["model", both], ["change", both],
  ]);
  expect(numeric.checked).toBe(true);
  expect(string.checked).toBe(true);
});

it.each([false, true])("publishes only the newest target after another selection in onValueChange (controlled=%s)", controlled => {
  const notify = vi.fn();
  const added = [{value: 0, fixed: "left"}];
  const both = [...added, {value: "0", fixed: "right"}];
  let chooseString: (() => void) | undefined;

  function Owner() {
    const [targets, setTargets] = useState<TransferTargetItem[] | null>([]);
    return <Transfer {...base} {...(controlled ? {value: targets} : {})}
      onValueChange={next => {
        notify("model", next);
        if (controlled) flushSync(() => setTargets(next));
        if (next?.length === 1 && next[0].value === 0) chooseString?.();
      }}
      onChange={next => notify("change", next)} />;
  }

  const view = render(<Owner />);
  const numeric = view.getByRole("checkbox", {name: "Numeric"}) as HTMLInputElement;
  const string = view.getByRole("checkbox", {name: "String"}) as HTMLInputElement;
  chooseString = () => fireEvent.click(string);
  fireEvent.click(numeric);

  expect(notify.mock.calls).toEqual([["model", added], ["model", both], ["change", both]]);
  expect([numeric.checked, string.checked]).toEqual([true, true]);
});

it.each([false, true])("removes consecutive targets using the accepted model (controlled=%s)", controlled => {
  const change = vi.fn();
  const initial = [
    { value: "a", label: "First" },
    { value: 0, fixed: "left" as const },
    { value: "lock", label: "Keep me" },
  ];
  const view = render(<Transfer {...base} defaultValue={initial}
    {...(controlled ? { value: initial } : {})} onChange={change} />);
  const target = within(view.getByRole("region", { name: "Selected" }));
  const first = target.getByRole("button", { name: /First/ });
  const second = target.getByRole("button", { name: /Numeric/ });
  act(() => {
    first.click();
    second.click();
  });
  expect(change.mock.calls.map(([value]) => value)).toEqual([
    [initial[1], initial[2]],
    controlled ? [initial[0], initial[2]] : [initial[2]],
  ]);
  expect(target.queryByText("First") !== null).toBe(controlled);
  expect(target.queryByText("Numeric") !== null).toBe(controlled);
  expect(target.getByText("Keep me")).toBeTruthy();
});

it("keeps typed keys, fixed order, overrides and missing targets when adding from the source",()=>{
  const change=vi.fn();
  const view=render(<Transfer {...base} onChange={change} defaultValue={[{value:"0",fixed:"right"},{value:"unloaded",label:"Remote label"}]}/>);
  fireEvent.click(view.getByRole("checkbox",{name:"Numeric"}));
  expect(change.mock.calls[0][0]).toEqual([{value:0,fixed:"left"},{value:"unloaded",label:"Remote label"},{value:"0",fixed:"right"}]);
  expect(within(view.getByRole("region",{name:"Selected"})).getByText("Remote label")).toBeTruthy();
});
it("applies filtered select-all only to eligible source items and clears removable selections across the full target",()=>{
  const change=vi.fn();
  const view=render(<Transfer {...base} defaultValue={[{value:"lock"},{value:"disabled"},{value:"missing"}]} showSearch onChange={change}/>);
  fireEvent.change(view.getByRole("searchbox",{name:"Available"}),{target:{value:"Alpha"}});
  fireEvent.click(view.getByRole("checkbox",{name:"Available"}));
  expect(change.mock.calls[0][0].map((i:TransferItem)=>i.value)).toEqual(["lock","disabled","missing","a"]);
  fireEvent.change(view.getByRole("searchbox",{name:"Selected"}),{target:{value:"Alpha"}});
  fireEvent.click(view.getByRole("button",{name:"Clear"}));
  expect(change.mock.calls[1][0]).toEqual([{value:"lock"},{value:"disabled"}]);
});
it("preserves a rejected controlled selection and blocks changes when read-only",()=>{
  const change=vi.fn();
  const view=render(<Transfer {...base} value={null} onChange={change}/>);
  const checkbox=view.getByRole("checkbox",{name:"Alpha"}) as HTMLInputElement;
  fireEvent.click(checkbox);
  expect(change.mock.calls[0][0]).toEqual([{value:"a"}]);expect(checkbox.checked).toBe(false);
  view.rerender(<Transfer {...base} readOnly value={null} onChange={change}/>);
  expect(checkbox.disabled).toBe(true);
  fireEvent.click(checkbox);expect(change).toHaveBeenCalledTimes(1);
});
it("drops stale remote results, keeps missing target labels, and accepts unfiltered server matches",async()=>{
  const requests=new Map<string,{signal:AbortSignal;resolve:(data:TransferItem[])=>void}>();
  const loader=(q:string,{signal}:{signal:AbortSignal})=>new Promise<TransferItem[]>(resolve=>requests.set(q,{signal,resolve}));
  const view=render(<Transfer {...base} data={loader} showSearch defaultValue={[{value:"old",label:"Retained"}]}/>);
  fireEvent.change(view.getByRole("searchbox",{name:"Available"}),{target:{value:"code"}});
  expect(requests.get("")!.signal.aborted).toBe(true);
  await act(async()=>requests.get("code")!.resolve([{value:"x",label:"Alias"}]));
  await act(async()=>requests.get("")!.resolve([{value:"y",label:"Stale"}]));
  expect(view.getByRole("checkbox",{name:"Alias"})).toBeTruthy();
  expect(view.queryByText("Stale")).toBeNull();
  expect(view.getByText("Retained")).toBeTruthy();
});

it("selects a windowed row and applies filtered selection beyond the rendered window",()=>{
  const options=Array.from({length:300},(_,value)=>({value,label:"Item "+value,disabled:value===299}));
  const change=vi.fn();
  const view=render(<Transfer {...base} data={options} virtualScroll showSearch onChange={change}/>);
  const source=within(view.getByRole("region",{name:"Available"}));
  expect(source.queryByText("Item 200")).toBeNull();
  const viewport=view.container.querySelector(".c-virtual-list")!;
  fireEvent.scroll(viewport,{target:{scrollTop:7200}});
  fireEvent.click(source.getByRole("checkbox",{name:"Item 200"}));
  expect(change.mock.lastCall?.[0]).toEqual([{value:200}]);
  fireEvent.change(source.getByRole("searchbox"),{target:{value:"Item 2"}});
  expect(source.getByText("Item 2")).toBeTruthy();
  fireEvent.click(source.getByRole("checkbox",{name:"Available"}));
  const keys=change.mock.lastCall?.[0].map((item:TransferItem)=>item.value);
  expect(keys).toContain(298);
  expect(keys).not.toContain(299);
  expect(keys).toHaveLength(110);
});

it("uses the panel empty state before custom rendering and restores results after clearing a filter",()=>{
  const renderSource=vi.fn(({data:items}:{data:TransferItem[]})=><span>{items.length} available</span>);
  const view=render(<Transfer {...base} virtualScroll showSearch renderSource={renderSource}/>);
  const source=view.getByRole("region",{name:"Available"});
  const target=view.getByRole("region",{name:"Selected"});
  expect(target.querySelector(".c-transfer-view-empty .c-empty__description")?.textContent).toBeTruthy();
  const search=within(source).getByRole("searchbox");
  fireEvent.change(search,{target:{value:"absent"}});
  expect(source.querySelector(".c-transfer-view-empty")).toBeTruthy();
  expect(renderSource.mock.calls.every(([scope])=>scope.data.length>0)).toBe(true);
  fireEvent.change(search,{target:{value:""}});
  expect(within(source).getByText("5 available")).toBeTruthy();
  expect(source.querySelector(".c-transfer-view-empty")).toBeNull();
});

it("keeps the icon-only clear button named and disables it after clearing",()=>{
  const view=render(<Transfer {...base} clearText="" defaultValue={[{value:"a"}]}/>);
  const panel=within(view.getByRole("region",{name:"Selected"}));
  const button=panel.getByRole("button",{name:"清空已选"}) as HTMLButtonElement;
  expect(button.textContent).toBe("");
  fireEvent.click(button);
  expect(button.disabled).toBe(true);
  expect(panel.queryByText("Alpha")).toBeNull();
});

it("refreshes the current source query while closed and resets it on reopening", async () => {
  const loader = vi.fn(async (query:string) => [{value:"a", label:query || "Alpha"}]);
  const ref = createRef<TransferInstance>();
  const field = <Transfer editMode="click" aria-label="Reports" data={loader} ref={ref} showSearch sourceTitle="Available"/>;
  const view = render(field);
  await act(async () => {});
  expect(loader.mock.calls.map(([query]) => query)).toEqual([""]);
  const refresh = ref.current!.refresh;
  await act(async () => {fireEvent.click(view.getByRole("button",{name:"Reports"}));});
  await act(async () => {fireEvent.change(view.getByRole("searchbox",{name:"Available"}),{target:{value:"weekly"}});});
  fireEvent.keyDown(view.getByRole("dialog"),{key:"Escape"});
  await act(refresh);
  expect(loader.mock.calls.map(([query]) => query)).toEqual(["","weekly","weekly"]);
  await act(async () => {fireEvent.click(view.getByRole("button",{name:"Reports"}));});
  expect(view.getByRole("checkbox",{name:"Alpha"})).toBeTruthy();
  expect(loader.mock.lastCall?.[0]).toBe("");
  const next = vi.fn(async () => []);
  view.rerender(<Transfer data={next} readPretty ref={ref}/>);
  await act(refresh);
  expect(next).not.toHaveBeenCalled();
  await act(async () => {view.rerender(<Transfer data={next} ref={ref}/>);});
  await act(refresh);
  expect(next).toHaveBeenCalledTimes(2);
  view.unmount();
  await refresh();
  expect(next).toHaveBeenCalledTimes(2);
});

it("applies configured defaults and lets an explicit field setting override them", () => {
  Transfer.setPropsDefaults({showSearch:true});
  try {
    const view = render(<Transfer data={data}/>);
    expect(view.getAllByRole("searchbox")).toHaveLength(2);
    view.rerender(<Transfer data={data} showSearch={false}/>);
    expect(view.queryByRole("searchbox")).toBeNull();
  } finally {
    Transfer.setPropsDefaults({showSearch:undefined});
  }
});

it("clears only movable entries belonging to the custom header's panel", () => {
  const change = vi.fn();
  const value = [{value: "a"}, {value: "unloaded"}, {value: "lock"}, {value: "disabled"}];
  const props = {...base, value, onChange: change};
  const draw = (showSelected: boolean) => <Transfer {...props} showSelected={showSelected}
    renderSourceTitle={({onClear}) => <button onClick={onClear}>Clear source</button>}
    renderTargetTitle={({onClear}) => <button onClick={onClear}>Clear target</button>} />;
  const view = render(draw(true));
  fireEvent.click(view.getByRole("button", {name: "Clear source"}));
  expect(change.mock.calls[0][0]).toEqual(value.slice(1));
  view.rerender(draw(false));
  fireEvent.click(view.getByRole("button", {name: "Clear source"}));
  expect(change.mock.calls[1][0]).toEqual(value);
  fireEvent.click(view.getByRole("button", {name: "Clear target"}));
  expect(change.mock.calls[2][0]).toEqual(value.slice(2));
});

it("reports the selected required row in a filtered custom target header", () => {
  const view = render(<Transfer {...base} targetFilterable value={[{value: "lock"}, {value: "disabled"}]}
    renderTargetTitle={({checked}) => <span>{checked ? "All checked" : "None checked"}</span>} />);
  const input = view.getByRole("searchbox");
  fireEvent.change(input, {target: {value: "Required"}});
  expect(view.getByText("All checked")).toBeTruthy();
  fireEvent.change(input, {target: {value: "Disabled"}});
  expect(view.getByText("None checked")).toBeTruthy();
});

it("keeps the Transfer panels inside one form control and respects explicit label targets", () => {
  const tree = (target?: string, name?: string) => (
    <FormItem label="Recipients" htmlFor={target}>
      <Transfer {...base} id="recipients" {...(name === undefined ? {} : { "aria-label": name })} />
    </FormItem>
  );
  const view = render(tree());
  const root = view.getByRole("group", { name: "Recipients" });
  expect(root.hasAttribute("data-form-composite")).toBe(true);
  expect(within(root).getByRole("region", { name: "Available" })).toBeTruthy();
  for (const target of ["recipients", "other"]) {
    view.rerender(tree(target));
    expect(root.getAttribute("role")).toBeNull();
    expect(root.getAttribute("aria-labelledby")).toBeNull();
  }
  view.rerender(tree(undefined, "Delivery list"));
  expect(view.getByRole("group", { name: "Delivery list" })).toBe(root);
  view.rerender(tree(undefined, ""));
  expect(root.getAttribute("aria-labelledby")).toBeNull();
  expect(root.getAttribute("role")).toBe("group");
});

it("keeps the source window and scroll position when target dragging changes", () => {
  const options = Array.from({length: 300}, (_, value) => ({value, label: "Item " + value}));
  const change = vi.fn();
  const transfer = (targetDraggable: boolean) => <Transfer {...base} data={options} virtualScroll
    defaultValue={[{value: 1}, {value: 2}]} targetDraggable={targetDraggable} onChange={change} />;
  const view = render(transfer(false));
  const source = view.getByRole("region", {name: "Available"});
  const target = view.getByRole("region", {name: "Selected"});
  const viewport = source.querySelector<HTMLElement>(".c-virtual-list")!;
  fireEvent.scroll(viewport, {target: {scrollTop: 7200}});
  view.rerender(transfer(true));
  expect(source.querySelector(".c-virtual-list")).toBe(viewport);
  expect(viewport.scrollTop).toBe(7200);
  expect(source.querySelectorAll(".c-transfer-list-item").length).toBeLessThan(300);
  expect(target.querySelector(".c-virtual-list")).toBeNull();
  expect(target.querySelectorAll("[draggable=true]")).toHaveLength(2);
  fireEvent.click(within(source).getByRole("checkbox", {name: "Item 200"}));
  expect(change.mock.lastCall?.[0].map((item: TransferItem) => item.value)).toEqual([1, 2, 200]);
  view.rerender(transfer(false));
  expect(source.querySelector(".c-virtual-list")).toBe(viewport);
  expect(target.querySelector(".c-virtual-list")).toBeTruthy();
});

it("updates the panel, row and target operation classes without replacing the selected rows", () => {
  const transfer = (prefixCls: string) => <ConfigProvider prefixCls={prefixCls}><Transfer {...base}
    defaultValue={[{value:"a"}]} targetDraggable targetOperation="menu" showSearch /></ConfigProvider>;
  const view = render(transfer("custom"));
  const target = view.container.querySelector(".custom-transfer-view-target")!;
  const row = target.querySelector(".custom-transfer-list-item");
  expect(row?.querySelector(".custom-transfer-list-item-operation-btn")).toBeTruthy();
  view.rerender(transfer("reports"));
  expect(target).toBe(view.container.querySelector(".reports-transfer-view-target"));
  expect(row).toBe(target.querySelector(".reports-transfer-list-item"));
  expect(row?.querySelector(".reports-transfer-list-item-drag-handle")).toBeTruthy();
  fireEvent.click(row!.querySelector(".reports-transfer-list-item-operation-btn")!);
  expect(document.querySelector(".reports-transfer-list-item-operation-danger")).toBeTruthy();
});

it("opens row tips on focus and keeps removal clicks inside the target operation", async () => {
  const click = vi.fn(), change = vi.fn();
  const option = {value:"sales", label:"Sales", fixed:"left" as const, tip:()=><strong>Weekly totals</strong>};
  const view = render(<div onClick={click}><Transfer {...base} data={[option]} targetDraggable
    defaultValue={[{value:"sales",fixed:"left"}]} onChange={change}/></div>);
  const target = view.getByRole("region", {name:"Selected"});
  const row = target.querySelector(".c-transfer-list-item-fixed.c-transfer-list-item-draggable")!;
  const tip = row.querySelector<HTMLElement>(".c-transfer-list-item-tip")!;
  expect(view.queryByText("Weekly totals")).toBeNull();
  fireEvent.focus(tip);
  const popup = await view.findByRole("tooltip");
  expect(popup.textContent).toBe("Weekly totals");
  expect(tip.getAttribute("aria-describedby")).toContain(popup.id);
  fireEvent.click(within(target).getByRole("button",{name:/Sales/}));
  expect(change.mock.lastCall?.[0]).toEqual([]);
  expect(click).not.toHaveBeenCalled();
});
