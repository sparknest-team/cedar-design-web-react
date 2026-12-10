import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import Tree,{type TreeInstance} from "..";

afterEach(cleanup);
const data=[{value:"team",label:"Team",children:[
  {value:1,label:"Ada"},{value:2,label:"Sam"},
  {value:3,label:"Locked",disableCheckbox:true,children:[{value:4,label:"Independent"}]},
]}];
const row=(name:string)=>screen.getByRole("treeitem",{name});
const state=(name:string)=>row(name).getAttribute("aria-checked");

it.each([false, true])("composes imperative checks, selections and expansions (controlled=%s)", controlled => {
  const ref = createRef<TreeInstance>();
  const checked = vi.fn(), selected = vi.fn(), expanded = vi.fn();
  const roots = [
    { value: "first", label: "First", children: [{ value: "a", label: "Alpha" }] },
    { value: "second", label: "Second", children: [{ value: "b", label: "Beta" }] },
  ];
  render(<Tree ref={ref} data={roots} checkable checkStrictly multiple defaultExpandAll={false}
    {...(controlled ? { checkedValues: [], selectedValues: [], expandedValues: [] } : {})}
    onCheck={checked} onSelect={selected} onExpand={expanded} />);
  act(() => {
    const tree = ref.current!;
    tree.checkNode("a");
    tree.checkNode("b");
    tree.selectNode("a");
    tree.selectNode("b");
    tree.expandNode("first");
    tree.expandNode("second");
    expect(tree.getCheckedNodes()).toEqual(controlled ? [] : [roots[0].children[0], roots[1].children[0]]);
    expect(tree.getSelectedNodes()).toEqual(controlled ? [] : [roots[0].children[0], roots[1].children[0]]);
    expect(tree.getExpandedNodes()).toEqual(controlled ? [] : roots);
    tree.checkNode("a", false);
    tree.selectNode("a", false);
    tree.expandNode("first", false);
  });
  const path = controlled ? [["a"], ["b"], []] : [["a"], ["a", "b"], ["b"]];
  expect(checked.mock.calls.map(([keys]) => keys)).toEqual(path);
  expect(selected.mock.calls.map(([keys]) => keys)).toEqual(path);
  expect(expanded.mock.calls.map(([keys]) => keys)).toEqual(controlled
    ? [["first"], ["second"], []]
    : [["first"], ["first", "second"], ["second"]]);
  expect(ref.current!.getExpandedNodes()).toEqual(controlled ? [] : [roots[1]]);
});

it("reports a half-checked ancestor from the current batch of child edits", () => {
  const ref = createRef<TreeInstance>();
  const changed = vi.fn();
  render(<Tree ref={ref} checkable data={data} onCheck={changed} />);
  act(() => {
    const tree = ref.current!;
    tree.checkNode(1);
    expect(tree.getHalfCheckedNodes()).toEqual([data[0]]);
    tree.checkNode(2);
    expect(tree.getHalfCheckedNodes()).toEqual([]);
    tree.checkNode(1, false);
    expect(tree.getHalfCheckedNodes()).toEqual([data[0]]);
  });
  expect(changed.mock.calls.map(([keys, info]) => [keys, info.halfCheckedValues])).toEqual([
    [[1], ["team"]],
    [[1, 2, "team"], []],
    [[2], ["team"]],
  ]);
});

it("publishes partial ancestors and handles Space without selecting or crossing disabled branches",()=>{
  const onCheck=vi.fn(),onSelect=vi.fn(),ref=createRef<TreeInstance>();
  render(<Tree ref={ref} data={data} checkable defaultExpandAll onCheck={onCheck} onSelect={onSelect}/>);
  fireEvent.click(row("Ada").querySelector(".c-checkbox")!);
  expect(state("Team")).toBe("mixed");
  expect(onCheck.mock.lastCall?.[1].halfCheckedNodes).toEqual([data[0]]);
  const tree=screen.getByRole("tree");
  fireEvent.keyDown(tree,{key:"ArrowDown"});
  fireEvent.keyDown(tree,{key:" "});
  expect(state("Team")).toBe("true");
  expect(state("Locked")).toBe("false");
  expect(state("Independent")).toBe("false");
  expect(onSelect).not.toHaveBeenCalled();
  expect(ref.current!.getCheckedNodes({checkedStrategy:"parent"})).toEqual([data[0]]);
  expect(ref.current!.getCheckedNodes({checkedStrategy:"child"})).toEqual(data[0].children.slice(0,2));
  fireEvent.click(row("Team").querySelector(".c-checkbox")!);
  expect(ref.current!.getCheckedNodes()).toEqual([]);
});

it("keeps controlled checked and half-checked state in strict mode while emitting the proposed values",()=>{
  const onCheck=vi.fn(),ref=createRef<TreeInstance>();
  render(<Tree ref={ref} data={data} checkable checkStrictly checkedValues={[1]} halfCheckedValues={["team"]}
    defaultExpandAll onCheck={onCheck}/>);
  act(()=>ref.current!.checkNode("team"));
  expect(onCheck.mock.lastCall?.[0]).toEqual([1,"team"]);
  expect(onCheck.mock.lastCall?.[1].halfCheckedValues).toEqual([]);
  expect(state("Team")).toBe("mixed");
  expect(state("Sam")).toBe("false");
  expect(ref.current!.getCheckedNodes({includeHalfChecked:true})).toEqual([data[0].children[0],data[0]]);
});

it("initializes leaf-only values, reveals ancestors, and emits child strategy from imperative batches",()=>{
  const onCheck=vi.fn(),ref=createRef<TreeInstance>();
  render(<Tree ref={ref} data={data} checkable onlyCheckLeaf defaultCheckedValues={["team",1]}
    checkedStrategy="child" defaultExpandChecked onCheck={onCheck}/>);
  expect(state("Team")).toBe("mixed");
  expect(state("Ada")).toBe("true");
  expect(ref.current!.getHalfCheckedNodes()).toEqual([data[0]]);
  act(()=>ref.current!.checkNode(["team",2,999],true,true));
  expect(onCheck.mock.lastCall?.[0]).toEqual([1,2]);
  expect(onCheck.mock.lastCall?.[1].node).toBeUndefined();
  act(()=>ref.current!.checkAll(false));
  expect(state("Ada")).toBe("false");
  expect(state("Team")).toBe("false");
});

it("uses mapped checkbox overrides before the tree-wide predicate",()=>{
  render(<Tree data={[{value:"a",label:"A",allow:true,locked:true},{value:"b",label:"B",allow:false}]}
    checkable={(_node,{level})=>level===0} fieldNames={{checkable:"allow",disableCheckbox:"locked"}}/>);
  fireEvent.click(row("A").querySelector(".c-checkbox")!);
  expect(state("A")).toBe("false");
  expect(state("B")).toBeNull();
});
