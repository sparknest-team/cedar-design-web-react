import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Tree, { type TreeInstance, type TreeNodeData } from "..";
import { Activity, createRef } from "react";
afterEach(cleanup);
function deferred() {
  let resolve!:()=>void, reject!:(reason:unknown)=>void;
  const promise=new Promise<void>((done,fail)=>{resolve=done;reject=fail;});
  return {promise,resolve,reject};
}
const row=(name:string)=>screen.getByRole("treeitem",{name});
const open=(name:string)=>fireEvent.click(row(name).querySelector(".c-tree-node-switcher")!);

it("expands only branches with supplied children and leaves unloaded branches available for loading", async () => {
  const ref = createRef<TreeInstance>();
  const remote: TreeNodeData = {value:"remote", label:"Remote"};
  const local: TreeNodeData = {value:"local", label:"Local", items:[{value:"local-child", label:"Local child", isLeaf:true}]};
  const data = [remote,local];
  const job = deferred();
  const loadMore = vi.fn(() => job.promise);
  render(<Tree ref={ref} data={data} fieldNames={{children:"items"}} defaultExpandAll={false} loadMore={loadMore}/>);
  const saved = ref.current!;
  act(() => saved.expandNode("remote"));
  expect(saved.getExpandedNodes()).toEqual([]);
  act(() => saved.expandAll());
  expect(saved.getExpandedNodes()).toEqual([local]);
  expect(loadMore).not.toHaveBeenCalled();

  open("Remote");
  expect(loadMore).toHaveBeenCalledOnce();
  const leaf = {value:"new", label:"New child", isLeaf:true};
  remote.items = [{value:"branch", label:"Loaded branch", items:[leaf]}];
  await act(async () => job.resolve());
  act(() => saved.expandAll());
  expect(saved.getExpandedNodes().map(node=>node.value)).toEqual(["remote","branch","local"]);
  expect(row("New child")).toBeTruthy();
});

it("runs saved tree commands against the committed data and suspends them with the tree", () => {
  const ref = createRef<TreeInstance>();
  const previous = vi.fn(), selected = vi.fn(), checked = vi.fn();
  const branch: TreeNodeData = {value:"replacement", label:"Replacement"};
  const tree = (mode: "visible" | "hidden", current: boolean) => <Activity mode={mode}>
    <Tree ref={ref} data={current ? [branch] : [{value:"old",label:"Old"}]} checkable
      onSelect={current ? selected : previous} onCheck={checked}/>
  </Activity>;
  const view = render(tree("visible",false));
  const saved = ref.current!;
  view.rerender(tree("hidden",true));
  act(() => { saved.selectAll(); saved.checkAll(); });
  expect(previous).not.toHaveBeenCalled();
  expect(selected).not.toHaveBeenCalled();
  expect(checked).not.toHaveBeenCalled();

  view.rerender(tree("visible",true));
  act(() => { saved.selectAll(); saved.checkAll(); });
  expect(saved.getSelectedNodes()).toEqual([branch]);
  expect(saved.getCheckedNodes()).toEqual([branch]);
  expect(selected.mock.calls[0][0]).toEqual(["replacement"]);
  expect(checked.mock.calls[0][0]).toEqual(["replacement"]);
  view.unmount();
  act(() => { saved.selectAll(false); saved.checkAll(false); });
  expect(selected).toHaveBeenCalledOnce();
  expect(checked).toHaveBeenCalledOnce();
  expect(saved.getSelectedNodes()).toEqual([]);
});

it("ignores retained load actions while Activity is hidden and resumes fresh loading", async () => {
  const first = deferred(), second = deferred();
  const loader = vi.fn().mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
  const node: TreeNodeData = {value:"root",label:"Team"};
  const data = [node];
  const onExpand = vi.fn(), onError = vi.fn();
  const tree = (mode: "visible" | "hidden") => <Activity mode={mode}>
    <Tree data={data} loadMore={loader} onExpand={onExpand} onLoadError={onError}/>
  </Activity>;
  const view = render(tree("visible"));
  const switcher = row("Team").querySelector(".c-tree-node-switcher")!;
  fireEvent.click(switcher);
  expect(loader).toHaveBeenCalledTimes(1);
  view.rerender(tree("hidden"));
  fireEvent.click(switcher);
  expect(loader).toHaveBeenCalledTimes(1);
  await act(async () => first.reject(new Error("Obsolete load")));
  view.rerender(tree("visible"));
  expect(row("Team").hasAttribute("aria-busy")).toBe(false);
  expect(onError).not.toHaveBeenCalled();
  fireEvent.click(switcher);
  expect(loader).toHaveBeenCalledTimes(2);
  node.children = [{value:"child",label:"Fresh child",isLeaf:true}];
  await act(async () => second.resolve());
  expect(row("Fresh child")).toBeTruthy();
  expect(onExpand).toHaveBeenCalledTimes(1);
});

it("deduplicates keyboard and pointer requests, expands updated children and propagates the checked state",async()=>{
  const node:TreeNodeData={value:"root",label:"Team"};
  const job=deferred(),loader=vi.fn(()=>job.promise),onExpand=vi.fn(),onCheck=vi.fn();
  render(<Tree data={[node]} defaultExpandAll loadMore={loader} fieldNames={{isLeaf:"terminal"}}
    checkable defaultCheckedValues={["root"]} onExpand={onExpand} onCheck={onCheck}/>);
  const tree=screen.getByRole("tree");
  act(()=>tree.focus());
  fireEvent.keyDown(tree,{key:"ArrowRight"});open("Team");
  expect(loader.mock.calls).toEqual([[node]]);
  expect(row("Team").getAttribute("aria-busy")).toBe("true");
  node.children=[{value:1,label:"Ada",terminal:true}];
  await act(async()=>job.resolve());
  expect(row("Team").hasAttribute("aria-busy")).toBe(false);
  expect(row("Ada").getAttribute("aria-checked")).toBe("true");
  expect(row("Ada").hasAttribute("aria-expanded")).toBe(false);
  expect(onExpand.mock.calls.map(([keys])=>keys)).toEqual([["root"]]);
  expect(onCheck.mock.lastCall?.[0]).toEqual(["root",1]);
});

it("reports an active failure with its original record and retries",async()=>{
  const node={value:1,label:"Team"},job=deferred(),error=Error("offline");
  const loader=vi.fn().mockReturnValueOnce(job.promise).mockResolvedValueOnce(undefined),onError=vi.fn();
  render(<Tree data={[node]} loadMore={loader} onLoadError={onError}/>);
  open("Team");await act(async()=>job.reject(error));
  expect(onError.mock.calls).toEqual([[error,node]]);
  expect(row("Team").hasAttribute("aria-busy")).toBe(false);
  await act(async()=>open("Team"));
  expect(loader).toHaveBeenCalledTimes(2);
  expect(row("Team").getAttribute("aria-expanded")).toBe("true");
});

it.each(["throw", "reject"] as const)("reports a load-error callback %s while keeping the branch retryable", async failure => {
  const node:TreeNodeData = {value:"root",label:"Team",isLeaf:false};
  const job = deferred();
  const loadError = new Error("Directory unavailable");
  const observerError = new Error("The load-error callback failed");
  const reportError = vi.fn();
  const loadMore = vi.fn().mockReturnValueOnce(job.promise).mockImplementationOnce(async (branch:TreeNodeData) => {
    branch.children = [{value:"ada",label:"Ada",isLeaf:true}];
  });
  const onLoadError = vi.fn(() => {
    if (failure === "throw") throw observerError;
    return Promise.reject(observerError);
  });
  vi.stubGlobal("reportError",reportError);
  try {
    render(<Tree animation={false} data={[node]} loadMore={loadMore} onLoadError={onLoadError}/>);
    open("Team");
    expect(row("Team").getAttribute("aria-busy")).toBe("true");
    await act(async()=>job.reject(loadError));
    expect(onLoadError).toHaveBeenCalledExactlyOnceWith(loadError,node);
    expect(reportError).toHaveBeenCalledExactlyOnceWith(observerError);
    expect(row("Team").hasAttribute("aria-busy")).toBe(false);
    expect(row("Team").getAttribute("aria-expanded")).toBe("false");

    await act(async()=>{open("Team");});
    expect(loadMore.mock.calls).toEqual([[node],[node]]);
    expect(row("Team").getAttribute("aria-expanded")).toBe("true");
    expect(row("Ada")).toBeTruthy();
  } finally {
    vi.unstubAllGlobals();
  }
});

it.each(["record","loader"])("ignores late results after changing the %s",async mode=>{
  const job=deferred(),next=deferred(),first={value:1,label:"Old"};
  const loader=vi.fn().mockReturnValueOnce(job.promise).mockReturnValueOnce(next.promise);
  const onExpand=vi.fn(),onLoadError=vi.fn();
  const view=render(<Tree data={[first]} loadMore={loader} {...{onExpand,onLoadError}}/>);
  open("Old");
  {
    const node=mode==="record" ? {...first,label:"New"} : first;
    view.rerender(<Tree data={[node]} loadMore={mode==="loader" ? ()=>next.promise : loader} {...{onExpand,onLoadError}}/>);
    expect(row(node.label).hasAttribute("aria-busy")).toBe(false);
    open(node.label);
  }
  await act(async()=>job.reject(Error("stale")));
  expect(onLoadError).not.toHaveBeenCalled();
  expect(onExpand).not.toHaveBeenCalled();
  {
    expect(screen.getByRole("treeitem").getAttribute("aria-busy")).toBe("true");
    await act(async()=>next.resolve());
    expect(onExpand).toHaveBeenCalledOnce();
  }
});

it("ignores a resolved request after unmount",async()=>{
  const job=deferred(),onExpand=vi.fn(),onLoadError=vi.fn();
  const view=render(<Tree data={[{value:1,label:"Old"}]} loadMore={()=>job.promise} {...{onExpand,onLoadError}}/>);
  open("Old");view.unmount();
  await act(async()=>job.resolve());
  expect(onExpand).not.toHaveBeenCalled();
  expect(onLoadError).not.toHaveBeenCalled();
});

it("keeps both expansions when sibling requests complete together",async()=>{
  const jobs=[deferred(),deferred()];
  render(<Tree data={[{value:0,label:"First"},{value:1,label:"Second"}]} loadMore={node=>jobs[Number(node.value)].promise}/>);
  open("First");open("Second");
  await act(async()=>jobs.forEach(job=>job.resolve()));
  expect(screen.getAllByRole("treeitem").map(item=>item.getAttribute("aria-expanded"))).toEqual(["true","true"]);
});
