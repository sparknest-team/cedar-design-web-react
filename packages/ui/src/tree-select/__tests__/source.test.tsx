import {act,cleanup,fireEvent,render,waitFor} from "@testing-library/react";
import {createRef} from "react";
import {afterEach,expect,it,vi} from "vitest";
import type {TreeNodeData} from "../../tree/model";
import {TreeSelect,type TreeSelectInstance} from "../TreeSelect";
afterEach(cleanup);

it.each(["direct", "click"] as const)("pauses %s root loading under a disabled fieldset", async editMode => {
  const jobs: {query: string; signal: AbortSignal; resolve(nodes: TreeNodeData[]): void}[] = [];
  const data = (query: string, {signal}: {signal: AbortSignal}) =>
    new Promise<TreeNodeData[]>(resolve => jobs.push({query, signal, resolve}));
  const ref = createRef<TreeSelectInstance>();
  const draw = (disabled: boolean) => <fieldset disabled={disabled}>
    <TreeSelect ref={ref} editMode={editMode} open filterable data={data} aria-label="Routes" />
  </fieldset>;
  const view = render(draw(true));
  await act(async () => { void ref.current?.refresh(); });
  expect(jobs).toHaveLength(0);

  view.rerender(draw(false));
  await act(async () => { jobs[0]?.resolve([{value: "north", label: "North"}]); });
  fireEvent.change(view.getByRole("combobox"), {target: {value: "old"}});
  expect(jobs.map(job => job.query)).toEqual(["", "old"]);
  const discarded = jobs.at(-1)!;
  view.rerender(draw(true));
  await act(async () => { discarded.resolve([{value: "old", label: "Obsolete"}]); });
  expect(discarded.signal.aborted).toBe(true);

  view.rerender(draw(false));
  await act(async () => { jobs.at(-1)?.resolve([{value: "north", label: "North"}]); });
  expect(jobs.map(job => job.query)).toEqual(["", "old", ""]);
  expect(view.queryByRole("treeitem", {name: "Obsolete"})).toBeNull();
  fireEvent.change(view.getByRole("combobox"), {target: {value: "south"}});
  expect(jobs.at(-1)?.query).toBe("south");
});

it("does not start a root search when its observer disables the fieldset", async () => {
  const data = vi.fn(async (_query: string) => [{value: "north", label: "North"}]);
  const view = render(<fieldset>
    <TreeSelect open filterable data={data} onSearch={() => { view.container.querySelector("fieldset")!.disabled = true; }} />
  </fieldset>);
  await act(async () => {});
  fireEvent.change(view.getByRole("combobox"), {target: {value: "south"}});
  await act(async () => {});
  expect(data.mock.calls.map(([query]) => query)).toEqual([""]);
});

it("keeps the query entered synchronously by the search observer", async () => {
  const load = vi.fn(async (query: string) => query ? [{ value: query, label: query }] : []);
  const view = render(<TreeSelect filterable data={load} onSearch={query => {
    if (query === "earlier") fireEvent.change(view.getByRole("combobox"), { target: { value: "latest" } });
  }} />);
  fireEvent.change(view.getByRole("combobox"), { target: { value: "earlier" } });
  expect(await view.findByRole("treeitem", { name: "latest" })).toBeTruthy();
  expect(load.mock.calls.map(([query]) => query).filter(Boolean)).toEqual(["latest"]);
});

it("reports a search notification failure without interrupting remote tree data", async () => {
  const problem = new Error("Tree observer failed");
  const reportError = vi.fn();
  vi.stubGlobal("reportError", reportError);
  try {
    const view = render(<TreeSelect filterable data={query => query ? [{ value: "harbor", label: "Harbor" }] : []}
      onSearch={() => { throw problem; }} />);
    fireEvent.change(view.getByRole("combobox"), { target: { value: "port" } });
    expect(await view.findByRole("treeitem", { name: "Harbor" })).toBeTruthy();
    expect(reportError).toHaveBeenCalledExactlyOnceWith(problem);
  } finally {
    vi.unstubAllGlobals();
  }
});

function pending() {
  let resolve!: (value: TreeNodeData[]) => void;
  let reject!: (reason:Error) => void;
  const promise = new Promise<TreeNodeData[]>((done,fail) => {resolve=done;reject=fail;});
  return {promise,resolve,reject};
}
it("retries a failed load while closed and retains the same public methods across renders", async () => {
  const first = new Error("Offline");
  const load = vi.fn().mockRejectedValueOnce(first).mockResolvedValue([{value:"dock",label:"Dock"}]);
  const error = vi.fn(),ref = createRef<TreeSelectInstance>();
  const view = render(<TreeSelect ref={ref} data={load} onLoadError={error}/>);
  const field = view.getByRole("combobox");
  await waitFor(() => expect(error).toHaveBeenCalledWith(first));
  const refresh = ref.current!.refresh;
  await act(refresh);
  expect(load).toHaveBeenCalledTimes(2);
  expect(ref.current!.refresh).toBe(refresh);
  expect(field.getAttribute("aria-expanded")).toBe("false");
  act(() => ref.current!.focus());
  expect(document.activeElement).toBe(field);
  act(() => ref.current!.blur());
  expect(document.activeElement).not.toBe(field);
  fireEvent.click(field);
  expect(await view.findByText("Dock")).toBeTruthy();
});
it("allows newer input while loading, hides stale errors and displays server matches with unrelated labels", async () => {
  const initial = pending(), older = pending(), latest = pending();
  const load = vi.fn().mockReturnValueOnce(initial.promise).mockReturnValueOnce(older.promise).mockReturnValueOnce(latest.promise);
  const error = vi.fn(),search=vi.fn();
  const view = render(<TreeSelect filterable data={load} onLoadError={error} onSearch={search} renderLoader={()=>"Looking up"}/>);
  const field = view.getByRole("combobox");
  fireEvent.change(field,{target:{value:"first"}});
  fireEvent.change(field,{target:{value:"route-12"}});
  expect(search.mock.calls).toEqual([["first"],["route-12"]]);
  expect(load.mock.calls.map(([q,{signal}])=>[q,signal.aborted])).toEqual([["",true],["first",true],["route-12",false]]);
  expect(view.getByText("Looking up")).toBeTruthy();
  await act(async () => {older.reject(new Error("Stale")); initial.resolve([{value:0,label:"Old"}]);});
  expect(error).not.toHaveBeenCalled();
  await act(async () => latest.resolve([{value:12,label:"Warehouse"}]));
  expect(await view.findByText("Warehouse")).toBeTruthy();
  expect(view.queryByText("Old")).toBeNull();
});

it("keeps a search entered after reopening ahead of work from the previous opening", async () => {
  const earlier = pending(), latest = pending();
  const load = vi.fn()
    .mockResolvedValueOnce([{ value: "default", label: "Initial depot" }])
    .mockReturnValueOnce(earlier.promise)
    .mockReturnValueOnce(latest.promise);
  const onLoadError = vi.fn();
  const show = (open: boolean) => <TreeSelect open={open} filterable retainInputValue data={load} onLoadError={onLoadError} />;
  const view = render(show(true));
  await view.findByRole("treeitem", { name: "Initial depot" });
  const field = view.getByRole("combobox");
  fireEvent.change(field, { target: { value: "old query" } });
  view.rerender(show(false));
  expect(field.getAttribute("aria-expanded")).toBe("false");
  view.rerender(show(true));
  fireEvent.change(field, { target: { value: "new query" } });
  expect(load.mock.calls.map(([query, context]) => [query, context.signal.aborted]))
    .toEqual([["", false], ["old query", true], ["new query", false]]);

  await act(async () => latest.resolve([{ value: "latest", label: "Current depot" }]));
  await act(async () => earlier.resolve([{ value: "older", label: "Old depot" }]));
  expect(view.getByRole("treeitem", { name: "Current depot" })).toBeTruthy();
  expect(view.queryByText("Old depot")).toBeNull();
  expect(onLoadError).not.toHaveBeenCalled();
});

it("forwards a lazy-branch error with its node and releases only the node's busy state", async () => {
  const node = {value:"pier",label:"Pier",isLeaf:false};
  const error = vi.fn(), task = pending(), cause = new Error("Node unavailable");
  const loadMore = vi.fn(async () => {await task.promise;});
  const view = render(<TreeSelect data={[node]} defaultOpen loadMore={loadMore} onLoadError={error}
    treeProps={{defaultExpandAll:false}}/>);
  const row = await view.findByRole("treeitem");
  fireEvent.click(row.querySelector(".c-tree-node-switcher")!);
  expect(loadMore).toHaveBeenCalledWith(node);
  expect(row.getAttribute("aria-busy")).toBe("true");
  expect(view.getByRole("combobox").hasAttribute("aria-busy")).toBe(false);
  await act(async () => task.reject(cause));
  expect(error.mock.calls).toEqual([[cause,node]]);
  expect(row.hasAttribute("aria-busy")).toBe(false);
});

it("keeps the active lazy branch closed until its loader settles, even after children arrive", async () => {
  const task = pending();
  const branch: TreeNodeData = {value:"route", label:"Route", isLeaf:false};
  const loadMore = vi.fn(async () => { await task.promise; });
  const onExpand = vi.fn(), onValueChange = vi.fn();
  const props = {
    defaultOpen:true, loadMore, selectable:"leaf" as const, onValueChange,
    popupContainer:false as const, treeProps:{defaultExpandAll:false, onExpand},
  };
  const view = render(<TreeSelect {...props} data={[branch]} />);
  const field = view.getByRole("combobox");
  act(() => field.focus());
  const row = view.getByRole("treeitem", {name:"Route"});
  expect(field.getAttribute("aria-activedescendant")).toBe(row.id);
  fireEvent.keyDown(field, {key:"ArrowRight"});
  expect(loadMore).toHaveBeenCalledExactlyOnceWith(branch);
  expect(row.getAttribute("aria-busy")).toBe("true");

  branch.children = [{value:"dock", label:"Dock", isLeaf:true}];
  view.rerender(<TreeSelect {...props} data={[branch]} />);
  fireEvent.keyDown(field, {key:"ArrowRight"});
  expect(row.getAttribute("aria-expanded")).toBe("false");
  fireEvent.keyDown(field, {key:"Enter"});
  expect(row.getAttribute("aria-expanded")).toBe("false");
  expect(view.queryByRole("treeitem", {name:"Dock"})).toBeNull();
  expect(field.getAttribute("aria-activedescendant")).toBe(row.id);
  expect(document.activeElement).toBe(field);
  expect(onExpand).not.toHaveBeenCalled();
  expect(onValueChange).not.toHaveBeenCalled();

  await act(async () => task.resolve([]));
  expect(row.hasAttribute("aria-busy")).toBe(false);
  expect(onExpand.mock.calls.map(([keys]) => keys)).toEqual([["route"]]);
  fireEvent.keyDown(field, {key:"ArrowRight"});
  const child = view.getByRole("treeitem", {name:"Dock"});
  expect(field.getAttribute("aria-activedescendant")).toBe(child.id);
  expect(document.activeElement).toBe(field);
  fireEvent.keyDown(field, {key:"Enter"});
  await waitFor(() => expect(onValueChange).toHaveBeenCalledExactlyOnceWith("dock"));
});


it.each(["new query", "same query"] as const)("finds a loaded child with the %s and unchanged source identities", async timing => {
  const branch: TreeNodeData = { value: "route", label: "Route directory", isLeaf: false };
  const data = [branch];
  const task = pending();
  const loadMore = vi.fn(async (node: TreeNodeData) => {
    node.children = await task.promise;
  });
  const onValueChange = vi.fn();
  const view = render(<TreeSelect filterable defaultOpen data={data} loadMore={loadMore}
    selectable="leaf" popupContainer={false} onValueChange={onValueChange}/>);
  const field = view.getByRole("combobox");
  if (timing === "same query") fireEvent.change(field, {target:{value:"Route"}});
  const row = await view.findByRole("treeitem", {name:"Route directory"});
  fireEvent.click(row.querySelector(".c-tree-node-switcher")!);
  expect(loadMore).toHaveBeenCalledExactlyOnceWith(branch);
  await act(async () => task.resolve([{value:"dock", label:"Route dock", isLeaf:true}]));
  if (timing === "new query") fireEvent.change(field, {target:{value:"dock"}});

  const child = await view.findByRole("treeitem", {name:"Route dock"});
  fireEvent.click(child);
  await waitFor(() => expect(onValueChange).toHaveBeenCalledExactlyOnceWith("dock"));
  expect(field.getAttribute("aria-expanded")).toBe("false");
});

it.each(["direct", "click"] as const)("only searches the completed IME query in %s mode", async editMode => {
  const load = vi.fn(async (query: string) => query === "上海" ? [{value: "harbor", label: "Dispatch terminal"}] : []);
  const search = vi.fn(), change = vi.fn(), inputChange = vi.fn();
  const view = render(<TreeSelect editMode={editMode} filterable data={load} onSearch={search}
    onInputValueChange={inputChange} onValueChange={change} aria-label="Dispatch terminal"/>);
  await waitFor(() => expect(load).toHaveBeenCalledTimes(1));
  if (editMode === "click") fireEvent.click(view.getByRole("button", {name: "Dispatch terminal"}));
  const field = await view.findByRole("combobox") as HTMLInputElement;
  if (editMode === "direct") fireEvent.click(field);
  expect(field.getAttribute("aria-expanded")).toBe("true");
  fireEvent.compositionStart(field);
  fireEvent.change(field, {target: {value: "上"}});
  expect(field.value).toBe("上");
  fireEvent.keyDown(field, {key: "Enter"});
  fireEvent.keyDown(field, {key: "Escape"});
  expect(field.isConnected && field.getAttribute("aria-expanded")).toBe("true");
  expect(search).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(load.mock.calls).toEqual([["", expect.anything()]]);
  fireEvent.compositionEnd(field, {data: "上海", target: {value: "上海"}});
  fireEvent.input(field, {target: {value: "上海"}});
  await view.findByRole("treeitem", {name: "Dispatch terminal"});
  expect(search.mock.calls).toEqual([["上海"]]);
  expect(inputChange.mock.calls).toEqual([["上海"]]);
  expect(load.mock.calls).toEqual([["", expect.anything()], ["上海", expect.anything()]]);
  fireEvent.keyDown(field, {key: "ArrowDown"});
  fireEvent.keyDown(field, {key: "Enter"});
  await waitFor(() => expect(change).toHaveBeenCalledExactlyOnceWith("harbor"));
});

it.each(["closed", "read only", "controlled query replaced"] as const)("ignores a late candidate when the field is %s", async reason => {
  const search = vi.fn();
  const draw = (interrupted: boolean) => <TreeSelect filterable data={[]} open={!interrupted || reason !== "closed"}
    readOnly={interrupted && reason === "read only"} inputValue={interrupted && reason === "controlled query replaced" ? "saved" : ""}
    onSearch={search}/>;
  const view = render(draw(false));
  const field = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.compositionStart(field);
  fireEvent.change(field, {target: {value: "上"}});
  view.rerender(draw(true));
  fireEvent.compositionEnd(field, {data: "上海", target: {value: "上海"}});
  expect(field.value).toBe(reason === "controlled query replaced" ? "saved" : "");
  expect(search).not.toHaveBeenCalled();
});
