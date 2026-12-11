import {act,cleanup,fireEvent,render,within} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {createRef} from "react";
import {Time,TimeRange,type TimeInstance} from "../TimeField";
afterEach(cleanup);

it.each([Time, TimeRange])("keeps its own trigger while forwarding popup presentation and notifications", Field => {
  const renderReference = vi.fn(() => <button>Replacement</button>);
  const onOpenChange = vi.fn(), onOpen = vi.fn(), onClose = vi.fn();
  const legacy = { renderReference, onOpen, onClose, popupClass: ["delivery-popup", { compact: true }] };
  const popupProps = legacy as Omit<typeof legacy, "renderReference">;
  const view = render(<Field editMode="direct" popupContainer={false} popupProps={popupProps} onOpenChange={onOpenChange} />);
  expect(renderReference).not.toHaveBeenCalled();
  const field = view.getAllByRole("combobox")[0]!;
  fireEvent.keyDown(field, { key: "ArrowDown" });
  const panel = view.getByRole("dialog");
  expect(panel.closest(".delivery-popup.compact")).toBeTruthy();
  fireEvent.keyDown(field, { key: "Escape" });
  expect(view.queryByRole("dialog")).toBeNull();
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  expect(onOpen).toHaveBeenCalledTimes(1);
  expect(onClose).toHaveBeenCalledTimes(1);
});

it.each(["part", "endpoint"] as const)("focuses the requested endpoint in the %s delayed editor", rangeGrouping => {
  const ref = createRef<TimeInstance>();
  const change = vi.fn();
  const view = render(<TimeRange ref={ref} editMode="click" rangeGrouping={rangeGrouping} format="HH:mm"
    defaultValue={["09:00", "18:00"]} popupContainer={false} onValueChange={change} />);
  act(() => ref.current!.focus(1));
  const dialog = within(view.getByRole("dialog"));
  const hour = (value: string) => dialog.getByRole("option", {name:value, selected:true});
  expect(document.activeElement).toBe(hour("18"));
  act(() => ref.current!.focus(0));
  expect(document.activeElement).toBe(hour("09"));
  act(() => ref.current!.focus(1));
  fireEvent.keyDown(document.activeElement!, { key: "Escape" });
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.click(view.getByRole("button", { name: "09:00 ~ 18:00" }));
  expect(within(view.getByRole("dialog")).getByRole("option", { name:"09", selected:true })).toBeTruthy();
  expect(view.getByRole("button", { pressed:true }).textContent).toContain("09:00");
  expect(change).not.toHaveBeenCalled();
});

it("commits the typed time before opening from the field or clock button", () => {
  const events: string[] = [];
  const view = render(<Time editMode="direct" format="HH:mm" defaultValue="09:00" popupContainer={false}
    onChange={value => events.push("change " + value)} onOpenChange={open => events.push("open " + open)} />);
  const input = view.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input, { target: { value: "10:15" } });
  input.setSelectionRange(input.value.length, input.value.length);
  fireEvent.click(input);
  expect(events).toEqual(["change 10:15", "open true"]);
  fireEvent.keyDown(input, { key: "Escape" });
  fireEvent.change(input, { target: { value: "11:30" } });
  fireEvent.click(view.container.querySelector("[data-field-open-trigger]")!);
  expect(events).toEqual(["change 10:15", "open true", "open false", "change 11:30", "open true"]);
  expect(view.getByRole("dialog")).toBeTruthy();
  expect(input.value).toBe("11:30");
  fireEvent.click(view.container.querySelector(".c-field-decorator__clear-btn")!);
  expect(view.queryByRole("dialog")).toBeNull();
  expect(input.value).toBe("");
  expect(events.slice(-2)).toEqual(["change undefined", "open false"]);
});

it("cancels a staged time and restores input focus when a subsequent selection is confirmed",()=>{
  const change=vi.fn();
  const view=render(<Time defaultValue="09:15" format="HH:mm" step={{minute:15}} onChange={change}/>);
  const input=view.getByRole("combobox") as HTMLInputElement;
  fireEvent.click(input);
  function pickMinute(value:string) {fireEvent.click(within(view.getByRole("listbox",{name:"Minutes"})).getByRole("option",{name:value}));}
  pickMinute("45");
  fireEvent.keyDown(view.getByRole("dialog"),{key:"Escape"});
  expect(change).not.toHaveBeenCalled();
  expect(input.value).toBe("09:15");
  fireEvent.click(input);
  pickMinute("30");
  const buttons=within(view.getByRole("dialog")).getAllByRole("button");
  fireEvent.click(buttons[buttons.length-1]);
  expect(input.value).toBe("09:30");
  expect(change.mock.calls).toEqual([["09:30",expect.any(Date)]]);
  expect(document.activeElement).toBe(input);
});

it("keeps both typed endpoints until focus leaves the group and accepts overnight only when enabled",()=>{
  const change=vi.fn();
  const base={format:"HH:mm",onChange:change,placeholder:["Start","End"]};
  const view=render(<TimeRange {...base}/>);
  const [start,end]=view.getAllByRole("combobox") as HTMLInputElement[];
  function typeOvernight() {
    fireEvent.change(start,{target:{value:"22:15"}});
    fireEvent.blur(start,{relatedTarget:end});
    fireEvent.change(end,{target:{value:"01:00"}});
    fireEvent.blur(end);
  }
  typeOvernight();
  expect(change).not.toHaveBeenCalled();
  expect(start.value).toBe("");
  view.rerender(<TimeRange {...base} showNextDay/>);
  typeOvernight();
  expect(change.mock.calls).toEqual([[["22:15","01:00"],[expect.any(Date),expect.any(Date)]]]);
  expect([start.placeholder,end.placeholder]).toEqual(["Start","End"]);
  expect(end.value).toBe("01:00");
});

it("returns a controlled field to its supplied value after typed commit and honors custom clear output",()=>{
  const change=vi.fn(),clear=vi.fn();
  const update = vi.fn();
  const view=render(<Time value="12:00" format="HH:mm" emptyValue={null} onValueChange={update} onChange={change} onClear={clear}/>);
  const input=view.getByRole("combobox") as HTMLInputElement;
  fireEvent.change(input,{target:{value:"11:15"}});
  fireEvent.keyDown(input,{key:"Enter"});
  expect(change.mock.calls).toEqual([["11:15",expect.any(Date)]]);
  expect(input.value).toBe("12:00");
  fireEvent.click(view.container.querySelector(".c-field-decorator__clear-btn")!);
  expect(change.mock.calls[1]).toEqual([null,undefined]);
  expect(clear).toHaveBeenCalledTimes(1);
  expect(update.mock.calls).toEqual([["11:15"], [null]]);
});

it("reports one field focus and blur while moving between native range inputs",()=>{
  const focus=vi.fn(),blur=vi.fn();
  const view=render(<TimeRange readOnly onFocus={focus} onBlur={blur}/>);
  const [start,end]=view.getAllByRole("combobox");
  fireEvent.focusIn(start);fireEvent.focusOut(start,{relatedTarget:end});fireEvent.focusIn(end,{relatedTarget:start});
  expect(focus).toHaveBeenCalledTimes(1);expect(blur).not.toHaveBeenCalled();
  fireEvent.focusOut(end);
  expect(blur).toHaveBeenCalledTimes(1);
});

it("opens a custom trigger, retains its native focus target and merges popup presentation",()=>{
  const change=vi.fn();
  const view=render(<Time defaultValue="09:15" format="HH:mm" popupProps={{popupClass:"schedule-popup"}}
    onChange={change}><button type="button"><span>Edit pickup</span></button></Time>);
  const trigger=view.getByRole("button",{name:"Edit pickup"});
  expect(view.queryByRole("combobox")).toBeNull();
  fireEvent.click(view.getByText("Edit pickup"));
  const dialog=view.getByRole("dialog");
  expect(dialog.closest(".c-time-field-popover.schedule-popup")).toBeTruthy();
  fireEvent.click(within(within(dialog).getByRole("listbox",{name:"Minutes"})).getByRole("option",{name:"30"}));
  const buttons=within(dialog).getAllByRole("button");
  fireEvent.click(buttons[buttons.length-1]);
  expect(change).toHaveBeenCalledWith("09:30",expect.any(Date));
  expect(document.activeElement).toBe(trigger);
});

it("renders selected content inside the decorator and honors icon-only opening",()=>{
  const view=render(<Time defaultValue="10:00" format="HH:mm" openTriggerTarget="icon"
    renderSelected={()=><span>Morning shift</span>} renderSuffixIcon={()=>"Open clock"}/>);
  expect(view.queryByRole("combobox")).toBeNull();
  fireEvent.click(view.getByText("Morning shift"));
  expect(view.queryByRole("dialog")).toBeNull();
  fireEvent.click(view.getByText("Open clock"));
  expect(view.getByRole("dialog")).toBeTruthy();
});

it.each([Time, TimeRange])("preserves conditional and nested popup classes as the field updates", Component => {
  const view = render(<Component open popupProps={{popupClass:["delivery", {compact:true, wide:false}]}} />);
  const popup = document.querySelector(".c-time-field-popover")!;
  expect(popup.classList.contains("delivery")).toBe(true);
  expect(popup.classList.contains("compact")).toBe(true);
  expect(popup.classList.contains("wide")).toBe(false);
  view.rerender(<Component open popupProps={{popupClass:[["wide"]]}} />);
  expect(popup.classList.contains("wide")).toBe(true);
  expect(popup.classList.contains("compact")).toBe(false);
});

it("opens the end panel from the second input and preserves its draft across grouping switches",()=>{
  const change=vi.fn();
  const props={defaultValue:["09:10:20","18:30:40"],onChange:change};
  const view=render(<TimeRange {...props} rangeGrouping="endpoint"/>);
  const end=view.getAllByRole("combobox")[1] as HTMLInputElement;
  fireEvent.keyDown(end,{key:"ArrowDown"});
  expect(view.getAllByRole("listbox")).toHaveLength(3);
  expect(view.container.ownerDocument.querySelectorAll(".c-range-grouping-summary button")[1].getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(within(view.getByRole("listbox",{name:"Minutes"})).getByRole("option",{name:"31"}));
  view.rerender(<TimeRange {...props} rangeGrouping="part"/>);
  expect(view.getAllByRole("listbox")).toHaveLength(6);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button",{name:"确定"}));
  expect(change.mock.calls[0][0]).toEqual(["09:10:20","18:31:40"]);
  expect(document.activeElement).toBe(end);
});

it("calls the direct clear factory on demand and emits the new value before clear", () => {
  const factory=vi.fn(()=>undefined);
  const update=vi.fn(), change=vi.fn(), clear=vi.fn();
  const view=render(<Time defaultValue="12:00" format="HH:mm" emptyValue={factory}
    onValueChange={update} onChange={change} onClear={clear}/>);
  expect(factory).not.toHaveBeenCalled();
  fireEvent.click(view.container.querySelector(".c-field-decorator__clear-btn")!);
  expect(factory).toHaveBeenCalledOnce();
  expect(update.mock.calls).toEqual([[undefined]]);
  expect(change.mock.calls).toEqual([[undefined,undefined]]);
  expect(update).toHaveBeenCalledBefore(change);
  expect(change).toHaveBeenCalledBefore(clear);
});

it.each([
  [false, false], [false, true], [true, false], [true, true],
])("ignores a queued minute selection after cancellation (range %s, controlled %s)", async (range, controlled) => {
  const onSelect = vi.fn();
  const onChange = vi.fn();
  const onOpenChange = vi.fn();
  const props = {
    "aria-label": "Delivery time",
    editMode: "click" as const,
    format: "HH:mm",
    defaultOpen: true,
    open: controlled ? true : undefined,
    onSelect,
    onChange,
    onOpenChange,
  };
  const view = render(range
    ? <TimeRange {...props} defaultValue={["09:00", "18:00"]}/>
    : <Time {...props} defaultValue="09:00"/>);
  function minutes() {
    return within(within(view.getByRole("dialog")).getAllByRole("listbox")[1]);
  }
  const cancel = within(view.getByRole("dialog")).getByRole("button", { name: "取消" });
  const staleOption = minutes().getByRole("option", { name: "31" });
  await act(async () => {
    fireEvent.click(cancel);
    fireEvent.click(staleOption);
  });
  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  expect(onSelect).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();

  if (!controlled) fireEvent.click(view.getByRole("button", { name: "Delivery time" }));
  expect(minutes().getByRole("option", { name: "00", selected: true })).toBeTruthy();
  fireEvent.click(minutes().getByRole("option", { name: "32" }));
  const expected = range ? ["09:32", "18:00"] : "09:32";
  expect(onSelect.mock.calls.map(([value]) => value)).toEqual([expected]);
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button", { name: "确定" }));
  expect(onChange.mock.calls.map(([value]) => value)).toEqual([expected]);
});
