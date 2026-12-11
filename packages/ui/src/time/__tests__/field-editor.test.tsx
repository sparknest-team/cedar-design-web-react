import { act, cleanup, fireEvent, render, waitFor, within } from "@testing-library/react";
import { createPortal } from "react-dom";
import { afterEach, expect, it, vi } from "vitest";
import { Form } from "../../form";
import { Date as DateField } from "../../date";
import { DateRange } from "../../date-range";
import { Time, TimeRange } from "../TimeField";
afterEach(cleanup);

it("keeps an edited value staged while focus moves to portaled content owned by the editor", () => {
  const change = vi.fn();
  const view = render(<>
    <Time editMode="click" aria-label="Pickup" format="HH:mm" defaultValue="09:15"
      onChange={change} renderExtra={() => createPortal(<button>Time help</button>, document.body)} />
    <button>Next field</button>
  </>);
  fireEvent.click(view.getByRole("button", { name: "Pickup" }));
  pickMinute(view.getByRole("dialog"), "30");
  const help = view.getByRole("button", { name: "Time help" });
  act(() => help.focus());
  expect(document.activeElement).toBe(help);
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();

  const next = view.getByRole("button", { name: "Next field" });
  act(() => next.focus());
  expect(view.queryByRole("dialog")).toBeNull();
  expect(change.mock.calls).toEqual([["09:30", expect.any(Date)]]);
  expect(document.activeElement).toBe(next);
});

it.each([
  { name: "Date", renderField: () => <DateField editMode="direct" defaultValue="2026-12-07" /> },
  { name: "DateRange", renderField: () => <DateRange editMode="direct" defaultValue={["2026-12-07", "2026-12-09"]} /> },
  { name: "Time", renderField: () => <Time editMode="direct" defaultValue="09:15" format="HH:mm" /> },
  { name: "TimeRange", renderField: () => <TimeRange editMode="direct" defaultValue={["09:15", "10:15"]} format="HH:mm" /> },
])("handles Escape one step at a time for a nested $name field", ({ renderField }) => {
  const view = render(<Time editMode="click" aria-label="Reservation" renderExtra={renderField} />);
  const reference = view.getByRole("button", { name: "Reservation" });
  fireEvent.click(reference);
  const editor = view.getByRole("dialog");
  const input = within(editor).getAllByRole<HTMLInputElement>("combobox")[0];
  act(() => input.focus());

  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(input.getAttribute("aria-expanded")).toBe("true");
  fireEvent.keyDown(input, { key: "Escape" });
  expect(input.getAttribute("aria-expanded")).toBe("false");
  expect(view.getByRole("dialog")).toBe(editor);
  expect(document.activeElement).toBe(input);

  const value = input.value;
  fireEvent.change(input, { target: { value: "1" } });
  expect(input.value).toBe("1");
  fireEvent.keyDown(input, { key: "Escape" });
  expect(input.value).toBe(value);
  expect(view.getByRole("dialog")).toBe(editor);

  fireEvent.keyDown(input, { key: "Escape" });
  expect(view.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(reference);
});

function pickMinute(panel:HTMLElement,name:string,index=0) {
  const minute=within(panel).getAllByRole("listbox",{name:"Minutes"})[index];
  fireEvent.click(within(minute).getByRole("option",{name}));
}
function confirm(panel:HTMLElement) {
  const actions=within(panel).getAllByRole("button");
  fireEvent.click(actions[actions.length-1]);
}

it("opens on double click and keeps a staged time through async rejection and retry",async()=>{
  const change=vi.fn(), select=vi.fn();
  const guard=vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  const view=render(<Time defaultValue="16:00" editMode="dblclick" aria-label="Pickup" format="HH:mm"
    step={{minute:15}} onSelect={select} onChange={change} beforeCommit={guard}/>);
  const ref=view.getByRole("button",{name:"Pickup"});
  fireEvent.click(ref);
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.doubleClick(ref);
  const panel=view.getByRole("dialog");
  pickMinute(panel,"15");
  expect(select).toHaveBeenCalledWith("16:15",expect.any(Date));
  await act(async()=>confirm(panel));
  expect(change).not.toHaveBeenCalled();
  expect(guard.mock.calls[0][0]).toEqual({previousValue:"16:00",value:"16:15"});
  await act(async()=>confirm(panel));
  expect(change.mock.calls).toEqual([["16:15",expect.any(Date)]]);
  expect(view.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(ref);
});

it("stages both endpoints in click mode, discards on escape and confirms the new session by keyboard",()=>{
  const update = vi.fn();
  const change=vi.fn();
  const view=render(<TimeRange editMode="click" aria-label="Dispatch window" defaultValue={["22:15","02:00"]}
    format="HH:mm" showNextDay step={{minute:15}} onChange={change} onValueChange={update}/>);
  const ref=view.getByRole("button",{name:"Dispatch window"});
  fireEvent.click(ref);
  pickMinute(view.getByRole("dialog"),"45",0);
  fireEvent.keyDown(view.getByRole("dialog"),{key:"Escape"});
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(ref,{key:"F2"});
  const panel=view.getByRole("dialog");
  pickMinute(panel,"30",1);
  fireEvent.keyDown(panel,{key:"Enter",ctrlKey:true});
  expect(change.mock.calls).toEqual([[["22:15","02:30"],[expect.any(Date),expect.any(Date)]]]);
  expect(update).toHaveBeenCalledOnce();
  expect(update).toHaveBeenCalledBefore(change);
});

it("invalidates a pending guard when a parent replaces the controlled range",async()=>{
  let resolve=(ok:boolean)=>{void ok;};
  const guard=vi.fn(()=>new Promise<boolean>(done=>{resolve=done;})),change=vi.fn();
  const common={editMode:"click" as const,format:"HH:mm",onChange:change,beforeCommit:guard,"aria-label":"Window"};
  const view=render(<TimeRange {...common} value={["09:00","10:00"]}/>);
  fireEvent.click(view.getByRole("button",{name:"Window"}));
  const panel=view.getByRole("dialog");pickMinute(panel,"30",1);confirm(panel);
  expect(guard).toHaveBeenCalledTimes(1);
  view.rerender(<TimeRange {...common} value={["14:00","15:30"]}/>);
  await act(async()=>resolve(true));
  expect(change).not.toHaveBeenCalled();
  expect(view.queryByRole("dialog")).toBeNull();
});

it("preserves a configured empty value until clearing is confirmed",()=>{
  const change=vi.fn();
  const view=render(<Time defaultValue="10:00" format="HH:mm" emptyValue={null} editMode="click" aria-label="Time" onChange={change}/>);
  fireEvent.click(view.getByRole("button",{name:"Time"}));
  const panel=view.getByRole("dialog");
  fireEvent.click(within(panel).getAllByRole("button")[0]);
  expect(change).not.toHaveBeenCalled();
  confirm(panel);
  expect(change.mock.calls).toEqual([[null,undefined]]);
});

it("scopes custom actions and presentation props to the direct panel and updates suffix state",()=>{
  const change=vi.fn();
  const view=render(<Time defaultValue="10:00" format="HH:mm" aria-label="Pickup" onChange={change}
    timePickerProps={{className:"pickup-panel"}} renderSuffixIcon={({popupOpen})=>popupOpen?"Expanded":"Collapsed"}
    renderExtra={()=>"Local time"}
    renderActions={({value,confirm,canConfirm})=><button disabled={!canConfirm} onClick={confirm}>Save {String(value)}</button>}/>);
  expect(view.getByText("Collapsed")).toBeTruthy();
  fireEvent.click(view.getByRole("combobox"));
  const panel=view.getByRole("dialog");
  expect(panel.querySelector(".pickup-panel")).toBeTruthy();
  expect(within(panel).getByText("Local time")).toBeTruthy();
  expect(view.getByText("Expanded")).toBeTruthy();
  pickMinute(panel,"15");
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(within(panel).getByRole("button",{name:"Save 10:15"}));
  expect(change).toHaveBeenCalledWith("10:15",expect.any(Date));
  expect(view.getByText("Collapsed")).toBeTruthy();
});

it("validates the nested form draft before a commit guard, keeps errors in the editor and permits correction",async()=>{
  const change=vi.fn(),guard=vi.fn(()=>true),seen=vi.fn();
  const model={dispatch:{cutoff:"16:00",zone:"local"}};
  const rules={validator:(value:unknown,done:(error?:string)=>void,context?:{model:Readonly<Record<string,unknown>>})=>{
    seen(value,context?.model);done(value==="16:30"?undefined:"Pick the half-hour");
  }};
  const view=render(<Form model={model} editMode="click"><Form.Item field="dispatch.cutoff" label="Dispatch" rules={rules} validateTrigger={[]}>
    <Time defaultOpen defaultValue="16:00" format="HH:mm" step={{minute:15}} onChange={change} beforeCommit={guard}/>
  </Form.Item></Form>);
  const panel=view.getByRole("dialog");
  pickMinute(panel,"15");confirm(panel);
  expect((await within(panel).findByRole("alert")).textContent).toBe("Pick the half-hour");
  expect(seen.mock.calls[0]).toEqual(["16:15",{dispatch:{cutoff:"16:15",zone:"local"}}]);
  expect(guard).not.toHaveBeenCalled();
  pickMinute(panel,"30");confirm(panel);
  await waitFor(()=>expect(change).toHaveBeenCalledWith("16:30",expect.any(Date)));
  expect(guard).toHaveBeenCalledTimes(1);
  expect(model.dispatch.cutoff).toBe("16:00");
});

it("shows only formatted range endpoints on the edit reference and reserves renderRead for display mode", () => {
  const read = vi.fn(() => "Read only");
  const view = render(<TimeRange editMode="click" placeholder={["Start", "End"]} renderRead={read}/>);
  expect(view.getByRole("button", {name:"—"})).toBeTruthy();
  view.rerender(<TimeRange editMode="click" format="HH:mm" value={[undefined,"11:00"]} renderRead={read}/>);
  expect(view.getByRole("button", {name:"11:00"})).toBeTruthy();
  expect(read).not.toHaveBeenCalled();
  view.rerender(<TimeRange readPretty format="HH:mm" value={[undefined,"11:00"]} renderRead={read}/>);
  expect(view.getByText("Read only")).toBeTruthy();
  expect(read).toHaveBeenCalledWith({value:[undefined,"11:00"],text:"11:00"});
});

it("copies the result of each range clear factory and commits only the confirmed draft", () => {
  const replacement=["07:00","08:00"];
  const factory=vi.fn(()=>replacement);
  const change=vi.fn();
  const view=render(<TimeRange editMode="click" format="HH:mm" defaultValue={["09:00","10:00"]}
    aria-label="Window" emptyValue={factory} onChange={change}/>);
  function clearDraft() {
    fireEvent.click(view.getByRole("button",{name:"Window"}));
    const panel=view.getByRole("dialog");
    fireEvent.click(within(panel).getByRole("button", {name:"清空"}));
    return panel;
  }
  expect(factory).not.toHaveBeenCalled();
  fireEvent.keyDown(clearDraft(),{key:"Escape"});
  expect(change).not.toHaveBeenCalled();
  const panel=clearDraft();
  replacement[1]="09:00";
  confirm(panel);
  expect(factory).toHaveBeenCalledTimes(2);
  expect(change.mock.calls).toEqual([[["07:00","08:00"],[expect.any(Date),expect.any(Date)]]]);
});
