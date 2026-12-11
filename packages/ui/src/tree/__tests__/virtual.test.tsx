import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Tree,{type TreeInstance} from "..";
afterEach(cleanup);
const data=Array.from({length:40},(_,i)=>({value:"node-"+i,label:"Node "+i}));
const options={height:90,estimatedSize:30,fixedSize:true,buffer:0};
it("scrolls by index and value, keeps the last command and ignores retained commands after unmount",()=>{
  const ref=createRef<TreeInstance>();
  const view=render(<Tree ref={ref} data={data} virtualListProps={options}/>);
  const viewport=view.container.querySelector(".c-virtual-list")!;
  const scroll=ref.current!.scrollIntoView;
  expect(screen.getAllByRole("treeitem")).toHaveLength(3);
  act(()=>scroll({index:20,align:"top"}));
  expect(viewport.scrollTop).toBe(600);
  act(()=>scroll({value:"node-15",align:"bottom"}));
  expect(viewport.scrollTop).toBe(390);
  act(()=>{scroll({index:20});scroll({index:3});});
  expect(viewport.scrollTop).toBe(90);
  view.unmount();viewport.scrollTop=37;scroll({index:20});
  expect(viewport.scrollTop).toBe(37);
});

it("reveals a selected offscreen node on focus and only references mounted items",()=>{
  const view=render(<Tree data={data} defaultSelectedValues={["node-20"]} virtualListProps={options}/>);
  const tree=screen.getByRole("tree"),viewport=view.container.querySelector(".c-virtual-list")!;
  const active=()=>document.getElementById(tree.getAttribute("aria-activedescendant") ?? "");
  act(()=>tree.focus());
  expect(active()).toBe(screen.getByRole("treeitem",{name:"Node 20"}));
  fireEvent.keyDown(tree,{key:"End"});
  expect(active()).toBe(screen.getByRole("treeitem",{name:"Node 39"}));
  viewport.scrollTop=0;fireEvent.scroll(viewport);
  expect(tree.hasAttribute("aria-activedescendant")).toBe(false);
  fireEvent.keyDown(tree,{key:"ArrowUp"});
  expect(active()).toBe(screen.getByRole("treeitem",{name:"Node 38"}));
  fireEvent.keyDown(tree,{key:"Home"});
  expect(active()).toBe(screen.getByRole("treeitem",{name:"Node 0"}));
  expect(viewport.scrollTop).toBe(0);
});

it("accepts scroll commands after switching from a regular tree to a virtual tree",()=>{
  const ref=createRef<TreeInstance>();
  const view=render(<Tree ref={ref} data={data}/>);
  const scroll=ref.current!.scrollIntoView;
  act(()=>scroll({index:20}));
  expect(screen.getAllByRole("treeitem")).toHaveLength(40);
  view.rerender(<Tree ref={ref} data={data} virtualListProps={options}/>);
  act(()=>scroll({index:20}));
  expect(screen.getAllByRole("treeitem")[0].textContent).toBe("Node 20");
});
