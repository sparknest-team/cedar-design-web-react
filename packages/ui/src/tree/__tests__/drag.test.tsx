import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { afterEach, expect, it, vi } from "vitest";
import Tree, { type TreeNodeStatus, type TreeNodeData } from "..";
import ChineseDemo from "../__demos__/TreeDragDemo.zh-CN";
import EnglishDemo from "../__demos__/TreeDragDemo.en-US";
afterEach(cleanup);
const data=[{value:0,label:"Root",children:[{value:1,label:"Child"}]},{value:2,label:"Other"},{value:3,label:"Fixed",draggable:false}];
const title=(name:string)=>screen.getByRole("treeitem",{name}).querySelector<HTMLElement>(".c-tree-node-title")!;
function dispatch(element:HTMLElement,type:string,y=0) {
  const event=new MouseEvent(type,{clientY:y,bubbles:true,cancelable:true});
  fireEvent(element,event);
  return event;
}
it.each([[109,-1,"gap-top"],[110,0,"highlight"],[130,1,"gap-bottom"]] as const)("detects a drop at %s and passes original records", (y,expected,suffix)=>{
  const onDrop=vi.fn(),onDragStart=vi.fn(),onDragEnd=vi.fn(),onDragLeave=vi.fn(),onDragOver=vi.fn();
  render(<Tree data={data} defaultExpandAll draggable {...{onDrop,onDragStart,onDragEnd,onDragLeave,onDragOver}}/>);
  const source=title("Root"),target=title("Other");
  vi.spyOn(target,"getBoundingClientRect").mockReturnValue({top:100,height:40} as DOMRect);
  const start=dispatch(source,"dragstart");
  expect(onDragStart.mock.lastCall).toEqual([start,data[0]]);
  const over=dispatch(target,"dragover",y);
  expect(over.defaultPrevented).toBe(true);
  expect(onDragOver.mock.lastCall).toEqual([over,data[1]]);
  expect(target.classList.contains("c-tree-node-title-"+suffix)).toBe(true);
  const leave=dispatch(target,"dragleave");
  expect(onDragLeave.mock.lastCall).toEqual([leave,data[1]]);
  expect(target.classList.contains("c-tree-node-title-"+suffix)).toBe(false);
  dispatch(target,"dragover",y);
  const drop=dispatch(target,"drop",y);
  expect(onDrop.mock.lastCall?.[0]).toEqual({e:drop,dragNode:data[0],dropNode:data[1],dropPosition:expected});
  const end=dispatch(source,"dragend");
  expect(onDragEnd.mock.lastCall).toEqual([end,data[0]]);
  expect(source.classList.contains("c-tree-node-title-dragging")).toBe(false);
});
it("rejects external drags, self, descendants of zero-valued parents, disabled drag targets and disallowed regions",()=>{
  const onDrop=vi.fn(),allowDrop=vi.fn(()=>false);
  render(<Tree data={data} defaultExpandAll draggable {...{onDrop,allowDrop}}/>);
  dispatch(title("Other"),"drop");
  dispatch(title("Root"),"dragstart");
  for(const label of ["Child","Root","Fixed","Other"]) {
    expect(dispatch(title(label),"dragover").defaultPrevented).toBe(false);
    dispatch(title(label),"drop");
  }
  expect(allowDrop).toHaveBeenCalled();
  expect(title("Fixed").draggable).toBe(false);
  expect(onDrop).not.toHaveBeenCalled();
});
it("cancels the pending drop if the source is replaced with a different record of the same key",()=>{
  const onDrop=vi.fn();
  const view=render(<Tree data={data} draggable onDrop={onDrop}/>);
  dispatch(title("Root"),"dragstart");
  view.rerender(<Tree data={[{...data[0]},...data.slice(1)]} draggable onDrop={onDrop}/>);
  dispatch(title("Other"),"drop");
  expect(onDrop).not.toHaveBeenCalled();
});

it("keeps dragging when the browser declines the optional text payload", () => {
  const onDragStart = vi.fn(), onDrop = vi.fn();
  const setData = vi.fn(() => { throw new DOMException("Data is protected", "InvalidStateError"); });
  render(<Tree data={data} draggable onDragStart={onDragStart} onDrop={onDrop} />);
  const start = new MouseEvent("dragstart", { bubbles: true, cancelable: true });
  Object.defineProperty(start, "dataTransfer", { value: { setData } });
  fireEvent(title("Root"), start);

  expect(setData).toHaveBeenCalledExactlyOnceWith("text/plain", "");
  expect(onDragStart).toHaveBeenCalledExactlyOnceWith(start, data[0]);
  const target = title("Other");
  vi.spyOn(target, "getBoundingClientRect").mockReturnValue({ top: 100, height: 40 } as DOMRect);
  expect(dispatch(target, "dragover", 120).defaultPrevented).toBe(true);
  const drop = dispatch(target, "drop", 120);
  expect(onDrop).toHaveBeenCalledExactlyOnceWith({ e: drop, dragNode: data[0], dropNode: data[1], dropPosition: 0 });
});

it.each(["source", "target"] as const)("drops a stale candidate if allowDrop replaces the %s", replaced => {
  const onDrop = vi.fn();
  let replaceDuringDrop = false;
  function Owner() {
    const [records, setRecords] = useState(data);
    return <Tree data={records} draggable onDrop={onDrop} allowDrop={() => {
      if (replaceDuringDrop) {
        replaceDuringDrop = false;
        const replacedKey = replaced === "source" ? 0 : 2;
        flushSync(() => setRecords(current => current.map(record => record.value === replacedKey ? { ...record } : record)));
      }
      return true;
    }} />;
  }
  render(<Owner />);
  const target = title("Other");
  vi.spyOn(target, "getBoundingClientRect").mockReturnValue({ top: 100, height: 40 } as DOMRect);
  dispatch(title("Root"), "dragstart");
  expect(dispatch(target, "dragover", 120).defaultPrevented).toBe(true);

  replaceDuringDrop = true;
  expect(dispatch(target, "drop", 120).defaultPrevented).toBe(false);
  expect(onDrop).not.toHaveBeenCalled();
  expect(target.classList.contains("c-tree-node-title-highlight")).toBe(false);
});

it("passes node status to the drag handle and prefers per-node icons",()=>{
  const label=vi.fn((node:{label?:string})=>node.label),local=vi.fn((_status:TreeNodeStatus)=>"local"),global=vi.fn((_scope:TreeNodeStatus & {node:TreeNodeData})=>"global");
  const first={value:"first",label:"First",dragIcon:local},second={value:"second",label:"Second"};
  render(<Tree data={[first,second]} draggable checkable defaultCheckedValues={["first"]}
    renderLabel={label} renderDragIcon={global}/>);
  expect(local.mock.lastCall?.[0]).toMatchObject({checked:true,selected:false,isLeaf:true});
  expect(global.mock.calls).toHaveLength(1);
  expect(global.mock.lastCall?.[0]).toMatchObject({node:second,checked:false,isLeaf:true});
  expect(label.mock.calls[0][0]).toBe(first);
});

it.each([
  [ChineseDemo, "显示复选框", "确认需求", "固定基线（禁止拖动）", "审核变更", "签署核对表", "通知团队"],
  [EnglishDemo, "Show checkboxes", "Confirm requirements", "Fixed baseline (drag disabled)", "Review changes", "Sign off checklist", "Notify team"],
] as const)("moves and reorders a nested task in the copyable example %#", (Demo, checkbox, source, fixed, review, signoff, notify) => {
  render(<Demo />);
  const item = (name: string) => screen.getByRole("treeitem", {name});
  const order = () => screen.getAllByRole("treeitem").map(row => row.dataset.key);
  const move = (from: string, to: string, y: number) => {
    const target = title(to);
    vi.spyOn(target, "getBoundingClientRect").mockReturnValue({top: 100, height: 40} as DOMRect);
    dispatch(title(from), "dragstart");
    const over = dispatch(target, "dragover", y);
    expect(over.defaultPrevented).toBe(true);
    dispatch(target, "drop", y);
  };
  expect(order()).toEqual(["plan", "requirements", "preparation", "baseline", "release", "review", "signoff", "publish", "notify"]);
  fireEvent.click(screen.getByRole("checkbox", {name: checkbox}));
  expect(item(source).getAttribute("aria-checked")).toBe("false");
  expect(item(review).hasAttribute("aria-checked")).toBe(false);
  expect(title(fixed).draggable).toBe(false);

  move(source, review, 120);
  expect(order()).toEqual(["plan", "preparation", "baseline", "release", "review", "signoff", "publish", "requirements", "notify"]);
  expect(item(source).getAttribute("aria-level")).toBe("3");

  move(source, signoff, 104);
  expect(order()).toEqual(["plan", "preparation", "baseline", "release", "review", "requirements", "signoff", "publish", "notify"]);
  expect(item(source).getAttribute("aria-level")).toBe("3");

  move(source, notify, 137);
  expect(order()).toEqual(["plan", "preparation", "baseline", "release", "review", "signoff", "publish", "notify", "requirements"]);
  expect(item(source).getAttribute("aria-level")).toBe("2");
});

it("consumes a completed drop before notifying the caller, even without dragend", () => {
  const other = { value: 4, label: "Third target" };
  let nestedDrop: MouseEvent | undefined;
  const onDrop = vi.fn(() => {
    if (!nestedDrop && onDrop.mock.calls.length === 1) {
      nestedDrop = dispatch(title("Third target"), "drop", 120);
    }
  });
  const onDragEnd = vi.fn();
  render(<Tree data={[...data, other]} draggable onDrop={onDrop} onDragEnd={onDragEnd} />);
  const source = title("Root");
  const target = title("Other");
  for (const element of [target, title("Third target")]) {
    vi.spyOn(element, "getBoundingClientRect").mockReturnValue({ top: 100, height: 40 } as DOMRect);
  }
  dispatch(source, "dragstart");
  expect(dispatch(target, "dragover", 120).defaultPrevented).toBe(true);
  expect(dispatch(target, "drop", 120).defaultPrevented).toBe(true);
  expect(onDrop).toHaveBeenCalledTimes(1);
  expect(nestedDrop?.defaultPrevented).toBe(false);
  expect(source.classList.contains("c-tree-node-title-dragging")).toBe(false);
  expect(dispatch(title("Third target"), "dragover", 120).defaultPrevented).toBe(false);

  const end = dispatch(source, "dragend");
  expect(onDragEnd).toHaveBeenCalledExactlyOnceWith(end, data[0]);
  dispatch(source, "dragstart");
  expect(dispatch(title("Third target"), "drop", 120).defaultPrevented).toBe(true);
  expect(onDrop).toHaveBeenCalledTimes(2);
});

it("keeps drag events in portaled node labels outside the tree's drag session", () => {
  const onDragStart = vi.fn(), onDragOver = vi.fn(), onDragLeave = vi.fn(), onDrop = vi.fn(), onDragEnd = vi.fn();
  render(<Tree data={data} draggable {...{ onDragStart, onDragOver, onDragLeave, onDrop, onDragEnd }}
    renderLabel={node => <>
      <span>{node.label}</span>
      {createPortal(<span draggable>{node.label} preview</span>, document.body)}
    </>} />);
  const source = title("Root"), target = title("Other");
  const sourcePreview = screen.getByText("Root preview"), targetPreview = screen.getByText("Other preview");
  vi.spyOn(target, "getBoundingClientRect").mockReturnValue({ top: 100, height: 40 } as DOMRect);

  dispatch(sourcePreview, "dragstart");
  expect(onDragStart).not.toHaveBeenCalled();
  expect(source.classList.contains("c-tree-node-title-dragging")).toBe(false);

  const start = dispatch(screen.getByText("Root"), "dragstart");
  expect(onDragStart).toHaveBeenCalledExactlyOnceWith(start, data[0]);
  const over = dispatch(target, "dragover", 120);
  expect(over.defaultPrevented).toBe(true);
  expect(dispatch(targetPreview, "dragover", 120).defaultPrevented).toBe(false);
  expect(onDragOver).toHaveBeenCalledExactlyOnceWith(over, data[1]);
  dispatch(targetPreview, "dragleave");
  expect(onDragLeave).not.toHaveBeenCalled();
  expect(target.classList.contains("c-tree-node-title-highlight")).toBe(true);
  expect(dispatch(targetPreview, "drop", 120).defaultPrevented).toBe(false);
  expect(onDrop).not.toHaveBeenCalled();
  dispatch(sourcePreview, "dragend");
  expect(onDragEnd).not.toHaveBeenCalled();
  expect(source.classList.contains("c-tree-node-title-dragging")).toBe(true);

  const drop = dispatch(target, "drop", 120);
  expect(drop.defaultPrevented).toBe(true);
  expect(onDrop).toHaveBeenCalledExactlyOnceWith({ e: drop, dragNode: data[0], dropNode: data[1], dropPosition: 0 });
  const end = dispatch(source, "dragend");
  expect(onDragEnd).toHaveBeenCalledExactlyOnceWith(end, data[0]);
});
