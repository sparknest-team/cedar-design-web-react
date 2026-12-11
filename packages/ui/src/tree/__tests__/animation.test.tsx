import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import Tree from "..";

const records=[{value:1,label:"Root",children:[{value:2,label:"Child"}]}];
const motions:{cancel:ReturnType<typeof vi.fn>;onfinish:(()=>void) | null}[]=[];
const animate=vi.fn(()=>{
  const motion={cancel:vi.fn(),onfinish:null};
  motions.push(motion);
  return motion;
});
const preference=new EventTarget();
const original=Object.getOwnPropertyDescriptor(HTMLElement.prototype,"animate");
beforeEach(()=>{
  motions.length=0;animate.mockClear();
  vi.stubGlobal("matchMedia",()=>Object.assign(preference,{matches:false}));
  Object.defineProperty(HTMLElement.prototype,"animate",{configurable:true,value:animate});
  vi.spyOn(HTMLElement.prototype,"scrollHeight","get").mockReturnValue(60);
  const style=document.createElement("style");
  style.id="tree-test-duration";style.textContent=".c-tree-node-list {transition-duration: 0.2s;}";
  document.head.append(style);
});
afterEach(()=>{
  cleanup();vi.unstubAllGlobals();vi.restoreAllMocks();
  document.getElementById("tree-test-duration")?.remove();
  if(original) Object.defineProperty(HTMLElement.prototype,"animate",original);
  else Reflect.deleteProperty(HTMLElement.prototype,"animate");
});
const toggle=()=>fireEvent.click(screen.getByRole("treeitem",{name:"Root"}).querySelector(".c-tree-node-switcher")!);
it("keeps collapsing rows inert until completion and reverses an interrupted collapse at the measured height",()=>{
  render(<Tree data={records}/>);
  expect(animate).not.toHaveBeenCalled();
  toggle();
  const group=screen.getByText("Child").closest(".c-tree-node-list")!;
  expect(group.hasAttribute("inert")).toBe(true);
  expect(screen.queryByRole("treeitem",{name:"Child"})).toBeNull();
  vi.spyOn(group,"getBoundingClientRect").mockReturnValue({height:24} as DOMRect);
  toggle();
  expect(motions[0].cancel).toHaveBeenCalled();
  expect(animate).toHaveBeenLastCalledWith([{height:"24px"},{height:"60px"}],expect.objectContaining({duration:200}));
  expect(group.hasAttribute("inert")).toBe(false);
  act(()=>motions[1].onfinish?.());
  toggle();
  act(()=>motions[2].onfinish?.());
  expect(screen.queryByText("Child")).toBeNull();
});
it("settles immediately if reduced motion is requested mid-transition",()=>{
  render(<Tree data={records}/>);
  toggle();
  act(()=>preference.dispatchEvent(Object.assign(new Event("change"),{matches:true})));
  expect(screen.queryByText("Child")).toBeNull();
});
it("omits motion when disabled or the system already prefers reduced motion",()=>{
  const view=render(<Tree data={records} animation={false}/>);
  toggle();
  expect(screen.queryByText("Child")).toBeNull();
  vi.stubGlobal("matchMedia",()=>Object.assign(preference,{matches:true}));
  view.rerender(<Tree data={records}/>);
  toggle();toggle();
  expect(screen.queryByText("Child")).toBeNull();
  expect(animate).not.toHaveBeenCalled();
});
