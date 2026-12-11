import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Tree, { treeProps } from "..";
afterEach(cleanup);
const data=[{value:0,label:"First",children:[{value:1,label:"One"}]},
  {value:2,label:"Last",children:[{value:3,label:"Nested",children:[{value:4,label:"Two"}]}]}];
const item=(name:string)=>screen.getByRole("treeitem",{name});
it("expands branches by default with compact titles and a separate default data array",()=>{
  render(<Tree data={data}/>);
  expect(treeProps.defaultExpandAll.default).toBe(true);
  expect(treeProps.data.default()).not.toBe(treeProps.data.default());
  expect(item("Two").getAttribute("aria-level")).toBe("3");
  expect(item("First").querySelector(".c-tree-node-title-block")).toBeNull();
  expect(item("One").querySelector(".c-tree-node-switcher-icon")).toBeNull();
});

it("draws connectors down continuing branches and ends them after the final sibling at each level",()=>{
  render(<Tree data={data} showLine blockNode/>);
  expect(screen.getByRole("tree").classList.contains("c-tree-show-line")).toBe(true);
  expect(item("First").classList.contains("c-tree-node-is-tail")).toBe(false);
  expect(item("Last").classList.contains("c-tree-node-is-tail")).toBe(true);
  expect(item("One").querySelector(".c-tree-node-indent-block-lineless")).toBeNull();
  expect(item("Two").querySelectorAll(".c-tree-node-indent-block-lineless")).toHaveLength(2);
  expect(item("Two").querySelector(".c-tree-node-switcher-icon svg")).toBeTruthy();
  expect(item("Last").querySelector(".c-tree-node-minus-icon")).toBeTruthy();
  fireEvent.click(item("Last").querySelector(".c-tree-node-switcher")!);
  expect(item("Last").querySelector(".c-tree-node-plus-icon")).toBeTruthy();
});

it("navigates with reversed horizontal arrows and preserves a custom leaf switcher in RTL",()=>{
  render(<Tree data={data} dir="rtl" style={{direction:"rtl"}} showLine defaultExpandAll={false}
    renderSwitcherIcon={(node,status)=>status.isLeaf ? <span data-leaf={node.value}/> : null}/>);
  const tree=screen.getByRole("tree");
  act(()=>tree.focus());
  fireEvent.keyDown(tree,{key:"ArrowLeft"});
  expect(item("One").querySelector("[data-leaf]")).toBeTruthy();
  fireEvent.keyDown(tree,{key:"ArrowLeft"});
  expect(item("One").getAttribute("data-focused")).toBe("true");
  fireEvent.keyDown(tree,{key:"ArrowRight"});
  expect(item("First").getAttribute("data-focused")).toBe("true");
});
