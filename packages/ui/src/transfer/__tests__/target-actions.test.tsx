import {act,cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {Transfer} from "../Transfer";
import {freezeTarget} from "../transfer-state";
import type {TransferTargetItem} from "../types";
afterEach(cleanup);
const base={targetOperation:"menu" as const,data:[{value:0,label:"Local"},{value:"0",label:"Required",required:true}],
  defaultValue:[{value:0},{value:"0"},{value:"old",label:"Remote"}],targetTitle:"Scheduled"};

it.each(["freeze", "rename"])("preserves an earlier clear when a target is edited by %s in the same batch", mode => {
  const change = vi.fn();
  const view = render(<Transfer {...base} onChange={change}
    renderTargetTitle={({onClear}) => <button onClick={onClear}>Clear removable</button>} />);
  const target = view.getByRole("region", {name:"Clear removable"});
  const row = within(target).getByText("Required").closest<HTMLElement>(".c-transfer-list-item")!;
  const clear = view.getByRole("button", {name:"Clear removable"});
  fireEvent.click(within(row).getByRole("button"));
  if (mode === "freeze") {
    const action = view.getByText("冻结到左侧");
    act(() => { clear.click(); action.click(); });
  } else {
    fireEvent.click(view.getByText("重命名"));
    const input = within(view.getByRole("dialog")).getByRole("textbox");
    fireEvent.change(input, {target:{value:"Updated"}});
    act(() => { clear.click(); fireEvent.keyDown(input, {key:"Enter"}); });
  }
  expect(change.mock.calls.map(([items]) => items)).toEqual([
    [{value:"0"}],
    mode === "freeze" ? [{value:"0",fixed:"left"}] : [{value:"0",label:"Updated"}],
  ]);
});

it("preserves an earlier clear when reordering a filtered target subset", () => {
  const change = vi.fn();
  const view = render(<Transfer targetTitle="Scheduled" targetDraggable targetFilterable onChange={change}
    data={[{value:"a",label:"Keep A",required:true},{value:"b",label:"Keep B",required:true},
      {value:"c",label:"Hidden"}]} defaultValue={[{value:"a"},{value:"c"},{value:"b"}]} />);
  const target = within(view.getByRole("region", {name:"Scheduled"}));
  fireEvent.change(target.getByRole("searchbox"), {target:{value:"Keep"}});
  const first = target.getByText("Keep A").closest<HTMLElement>(".c-transfer-list-item")!;
  const second = target.getByText("Keep B").closest<HTMLElement>(".c-transfer-list-item")!;
  fireEvent.dragStart(first.querySelector("[draggable]")!);
  const clear = target.getByRole("button", {name:/清空|clear/i});
  act(() => {
    clear.click();
    fireEvent.drop(second);
  });
  expect(change.mock.calls.map(([items]) => items)).toEqual([
    [{value:"a"},{value:"b"}], [{value:"b"},{value:"a"}],
  ]);
});

it("discards the drop if an earlier clear removes the dragged item in the same batch", () => {
  const change = vi.fn();
  const view = render(<Transfer targetTitle="Scheduled" targetDraggable clearText="Clear" onChange={change}
    data={[{value:"a",label:"Remove me"},{value:"b",label:"Keep me",required:true}]}
    defaultValue={[{value:"a"},{value:"b"}]} />);
  const target = within(view.getByRole("region", {name:"Scheduled"}));
  const dragged = target.getByText("Remove me").closest(".c-transfer-list-item")!;
  const destination = target.getByText("Keep me").closest(".c-transfer-list-item")!;
  fireEvent.dragStart(dragged.querySelector("[draggable]")!);
  act(() => {
    target.getByRole("button", {name:"Clear"}).click();
    fireEvent.drop(destination);
  });
  expect(change).toHaveBeenCalledExactlyOnceWith([{value:"b"}]);
});

it("renames a missing target, trims input, and reports change before rename",()=>{
  const events:string[]=[];
  const view=render(<Transfer {...base} onChange={v=>events.push(JSON.stringify(v))} onRename={(v,label)=>events.push(v+":"+label)}/>);
  const row=within(view.getByRole("region",{name:"Scheduled"})).getByText("Remote").closest(".c-transfer-list-item")!;
  fireEvent.click(within(row as HTMLElement).getByRole("button"));
  fireEvent.click(view.getByText("重命名"));
  const input=within(view.getByRole("dialog")).getByRole("textbox");
  fireEvent.change(input,{target:{value:"  Restored  "}});
  fireEvent.keyDown(input,{key:"Enter"});
  expect(events).toEqual([JSON.stringify([{value:0},{value:"0"},{value:"old",label:"Restored"}]),"old:Restored"]);
  expect(view.getByText("Restored")).toBeTruthy();
});

it("disables required removal and forwards custom actions without mutating selection",()=>{
  const run=vi.fn(),change=vi.fn();
  const view=render(<Transfer {...base} onTargetAction={run} onChange={change}
    targetActions={[{key:"rename",label:"Inspect"},{key:"blocked",label:"Archive",disabled:item=>item.required===true}]}/>);
  const row=within(view.getByRole("region",{name:"Scheduled"})).getByText("Required").closest(".c-transfer-list-item")!;
  fireEvent.click(within(row as HTMLElement).getByRole("button"));
  expect(view.getByText("删除").closest("button")?.getAttribute("aria-disabled")).toBe("true");
  fireEvent.click(view.getByText("删除"));
  expect(view.getByText("Archive").closest("button")?.getAttribute("aria-disabled")).toBe("true");
  fireEvent.click(view.getByText("Archive"));
  fireEvent.click(view.getByText("Inspect"));
  expect(run).toHaveBeenCalledWith("rename",expect.objectContaining({value:"0",required:true}));
  expect(change).not.toHaveBeenCalled();
});

it("inserts at the adjoining fixed partition and preserves target metadata",()=>{
  const items:TransferTargetItem[]=[{value:"l",fixed:"left"},{value:0,label:"Numeric"},{value:"0",label:"String"},{value:"r",fixed:"right"}];
  const right=freezeTarget(items,0,"right")!;
  expect(right).toEqual([items[0],items[2],{...items[1],fixed:"right"},items[3]]);
  const left=freezeTarget(right,"0","left")!;
  expect(left.map(v=>v.value)).toEqual(["l","0",0,"r"]);
  expect(freezeTarget(left,"0")![1]).toEqual(items[2]);
  expect(freezeTarget(right,0)![2]).toEqual(items[1]);
  expect(items[1]).not.toHaveProperty("fixed");
});

it("reorders only filtered target slots, inherits the destination partition and retains a missing target",()=>{
  const change=vi.fn();
  const view=render(<Transfer targetTitle="Scheduled" targetDraggable targetFilterable onChange={change}
    data={[{value:"a",label:"Report A"},{value:"b",label:"Report B"}]}
    defaultValue={[{value:"a",label:"Report A renamed"},{value:"missing",label:"Offline"},{value:"b",fixed:"right"}]}/>);
  const region=view.getByRole("region",{name:"Scheduled"});
  fireEvent.change(within(region).getByRole("searchbox"),{target:{value:"Report"}});
  const rows=region.querySelectorAll(".c-transfer-list-item");
  fireEvent.dragStart(rows[0].querySelector("[draggable]")!);
  fireEvent.dragOver(rows[1]);fireEvent.drop(rows[1]);
  expect(change.mock.calls[0][0]).toEqual([{value:"b",fixed:"right"},{value:"missing",label:"Offline"},{value:"a",label:"Report A renamed",fixed:"right"}]);
});
it("discards a drag when the filtered rows change before drop",()=>{
  const change=vi.fn();
  const view=render(<Transfer {...base} targetDraggable targetFilterable onChange={change}/>);
  const region=view.getByRole("region",{name:"Scheduled"});
  fireEvent.dragStart(region.querySelector("[draggable]")!);
  fireEvent.change(within(region).getByRole("searchbox"),{target:{value:"Remote"}});
  fireEvent.drop(region.querySelector(".c-transfer-list-item")!);
  expect(change).not.toHaveBeenCalled();
});

it.each(["disabled", "readonly", "dragging off"])("discards an interrupted drag after %s is restored", mode => {
  const change = vi.fn();
  const transfer = (interrupted: boolean) => <Transfer {...base} onChange={change}
    targetDraggable={!(interrupted && mode === "dragging off")} disabled={interrupted && mode === "disabled"}
    readOnly={interrupted && mode === "readonly"}/>;
  const view = render(transfer(false));
  const target = view.getByRole("region", {name:"Scheduled"});
  fireEvent.dragStart(target.querySelector("[draggable=true]")!);
  view.rerender(transfer(true));
  view.rerender(transfer(false));
  const rows = target.querySelectorAll(".c-transfer-list-item");
  fireEvent.drop(rows[1]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.dragStart(rows[0].querySelector("[draggable=true]")!);
  fireEvent.drop(rows[1]);
  expect(change).toHaveBeenCalledTimes(1);
});
