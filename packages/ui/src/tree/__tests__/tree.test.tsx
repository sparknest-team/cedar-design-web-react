import { createPortal } from "react-dom";
import { ConfigProvider } from "../../config-provider";
import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Tree, { type TreeInstance } from "..";
afterEach(cleanup);

const data=[{value:0,label:"Engineering",children:[{value:"0",label:"Platform"},{value:2,label:"Archived",disabled:true}]},{value:3,label:"Sales"}];
it("scrolls only the last keyboard destination and cancels a pending scroll on blur or unmount", async () => {
  const rows = [{value:"a",label:"Alpha"}, {value:"b",label:"Beta"}, {value:"c",label:"Gamma"}];
  const view = render(<Tree data={rows} animation={false}/>);
  const tree = screen.getByRole("tree");
  const [alpha, beta, gamma] = screen.getAllByRole("treeitem").map(item => {
    const scroll = vi.fn();
    Object.defineProperty(item, "scrollIntoView", {value:scroll, configurable:true});
    return scroll;
  });
  await act(async () => tree.focus());
  alpha.mockClear();
  const key = (name: string) => tree.dispatchEvent(new KeyboardEvent("keydown", {key:name, bubbles:true, cancelable:true}));
  await act(async () => { key("ArrowDown"); key("ArrowDown"); });
  expect(tree.getAttribute("aria-activedescendant")).toBe(screen.getByRole("treeitem", {name:"Gamma"}).id);
  expect(gamma).toHaveBeenCalledOnce();
  expect(beta).not.toHaveBeenCalled();
  await act(async () => { key("ArrowUp"); tree.blur(); });
  expect(beta).not.toHaveBeenCalled();
  act(() => tree.focus());
  await act(async () => { key("Home"); view.unmount(); });
  expect(alpha).not.toHaveBeenCalled();
});
it("navigates branches, skips disabled items and keeps numeric and string keys distinct",()=>{
  const select=vi.fn();
  render(<Tree data={data} defaultExpandAll={false} onSelect={select}/>);
  const tree=screen.getByRole("tree");
  act(()=>tree.focus());
  const key=(key:string)=>fireEvent.keyDown(tree,{key});
  const active=()=>document.getElementById(tree.getAttribute("aria-activedescendant")!);
  expect(active()).toBe(screen.getByRole("treeitem",{name:"Engineering"}));
  key("ArrowRight");key("ArrowRight");key("Enter");
  expect(select.mock.calls[0][0]).toEqual(["0"]);
  expect(select.mock.calls[0][1].node).toBe(data[0].children![0]);
  key("ArrowDown");
  expect(active()).toBe(screen.getByRole("treeitem",{name:"Sales"}));
  key("Home");key("ArrowLeft");
  expect(screen.queryByText("Platform")).toBeNull();
});

it("keeps ancestors of matching mapped labels and only opens their configured branches",()=>{
  const records=[{id:1,text:"Parent",items:[{id:2,text:"Alpha"},{id:3,text:"Beta"}]}];
  render(<Tree data={records} fieldNames={{value:"id",label:"text",children:"items"}}
    searchValue="PH" defaultExpandedValues={[2]}/>);
  expect(screen.getAllByRole("treeitem").map(row=>row.textContent?.trim())).toEqual(["Parent","Alpha"]);
});

it("reports controlled proposals from a ref without changing the rendered selection or expansion",()=>{
  const ref=createRef<TreeInstance>(),select=vi.fn(),expand=vi.fn();
  render(<Tree ref={ref} data={data} selectedValues={[3]} expandedValues={[]} onSelect={select} onExpand={expand}/>);
  act(()=>{ref.current!.selectAll();ref.current!.expandAll();});
  expect(select.mock.calls[0][0]).toEqual([0]);
  expect(expand.mock.calls[0][0]).toEqual([0]);
  expect(ref.current!.getSelectedNodes()).toEqual([data[1]]);
  expect(ref.current!.getExpandedNodes()).toEqual([]);
  expect(screen.queryByText("Platform")).toBeNull();
});

it.each([false, true])("keeps node actions separate from selection in a tree (virtual=%s)", virtual => {
  const select = vi.fn(), expand = vi.fn(), extra = vi.fn(), external = vi.fn();
  render(<Tree data={data} defaultExpandAll={false} animation={false} actionOnNodeClick="expand"
    onSelect={select} onExpand={expand} virtualListProps={virtual ? {height: 120, estimatedSize: 32} : undefined}
    renderLabel={node => <>{node.label}{node.value === 0 &&
      createPortal(<button type="button" onClick={external}>External action</button>, document.body)}</>}
    renderExtra={node => node.value === 0 && <button type="button" onClick={extra}>Node details</button>} />);
  const action = screen.getByRole("button", {name: "Node details"});
  act(() => action.focus());
  fireEvent.click(action);
  fireEvent.click(screen.getByRole("button", {name: "External action"}));
  expect([extra.mock.calls.length, external.mock.calls.length]).toEqual([1, 1]);
  expect(document.activeElement).toBe(action);
  expect(select).not.toHaveBeenCalled();
  expect(expand).not.toHaveBeenCalled();
  expect(screen.queryByText("Platform")).toBeNull();

  fireEvent.click(screen.getByText("Engineering"));
  expect(document.activeElement).toBe(screen.getByRole("tree"));
  expect(select.mock.calls[0][0]).toEqual([0]);
  expect(expand.mock.calls[0][0]).toEqual([0]);
});
it("moves pointer focus to the clicked node even when the tree was previously blurred",()=>{
  render(<Tree data={data} multiple/>);
  fireEvent.click(screen.getByText("Sales"));
  const tree=screen.getByRole("tree");
  expect(document.activeElement).toBe(tree);
  expect(document.getElementById(tree.getAttribute("aria-activedescendant")!)).toBe(screen.getByRole("treeitem",{name:"Sales"}));
  fireEvent.keyDown(tree,{key:" "});
  expect(screen.getByRole("treeitem",{name:"Sales"}).getAttribute("aria-selected")).toBe("false");
});

it("follows live provider and DOM directions when navigating a tree in a portal", () => {
  const selected = vi.fn();
  const renderTree = (dir: "rtl" | "ltr", local?: "rtl" | "ltr") => <ConfigProvider dir={dir}>
    {createPortal(<div dir={local}><Tree data={data} animation={false} defaultExpandAll={false} onSelect={selected}/></div>, document.body)}
  </ConfigProvider>;
  const view = render(renderTree("rtl"));
  const tree = screen.getByRole("tree");
  act(() => tree.focus());
  fireEvent.keyDown(tree, {key: "ArrowLeft"});
  const parent = screen.getByRole("treeitem", {name: "Engineering"});
  expect(parent.getAttribute("aria-expanded")).toBe("true");
  fireEvent.keyDown(tree, {key: "ArrowLeft"});
  expect(tree.getAttribute("aria-activedescendant")).toBe(screen.getByRole("treeitem", {name: "Platform"}).id);
  view.rerender(renderTree("ltr"));
  fireEvent.keyDown(tree, {key: "ArrowLeft"});
  expect(tree.getAttribute("aria-activedescendant")).toBe(parent.id);
  view.rerender(renderTree("ltr", "rtl"));
  fireEvent.keyDown(tree, {key: "ArrowRight"});
  expect(parent.getAttribute("aria-expanded")).toBe("false");
  expect(selected).not.toHaveBeenCalled();
});

it("updates classes on mounted branches, switchers and draggable nodes when the prefix changes", () => {
  const tree = (prefixCls: string) => <ConfigProvider prefixCls={prefixCls}>
    <Tree data={data} draggable showLine blockNode />
  </ConfigProvider>;
  const view = render(tree("catalog"));
  const root = screen.getByRole("tree");
  const child = screen.getByRole("treeitem", {name:"Platform"});
  expect(root.querySelector(".catalog-tree-node-list")?.contains(child)).toBe(true);
  view.rerender(tree("orders"));
  expect(root.classList.contains("orders-tree-block-node")).toBe(true);
  expect(child.classList.contains("orders-tree-node-is-leaf")).toBe(true);
  expect(root.querySelector(".orders-tree-node-list")?.contains(child)).toBe(true);
  expect(root.querySelector(".orders-tree-node-minus-icon")).toBeTruthy();
  expect(child.querySelector(".orders-tree-node-title-draggable")).toBeTruthy();
  expect(root.querySelector('[class*="catalog-tree"]')).toBeNull();
});
