import { flushSync } from "react-dom";
import { ConfigProvider } from "../../config-provider";
import { act,cleanup,fireEvent,render,within } from "@testing-library/react";
import { afterEach,expect,it,vi } from "vitest";
import { TimePicker } from "..";
import { TimeRangePicker } from "../../time-range";
afterEach(cleanup);

it.each([false, true])("confirms the current wheel selection inside onSelect (range=%s)", range => {
  const change = vi.fn(), confirmed = vi.fn(), accepted = vi.fn();
  let confirm: (() => boolean) | undefined;
  const options = {
    format: "HH:mm", step: { minute: 15 }, onChange: change, onConfirm: confirmed,
    onSelect: () => accepted(confirm?.()),
    renderActions: (actions: { confirm(): boolean }) => {
      confirm = actions.confirm;
      return null;
    },
  };
  const view = render(range
    ? <TimeRangePicker {...options} defaultValue={["09:00", "18:00"]} />
    : <TimePicker {...options} defaultValue="09:00" />);
  const minutes = view.getAllByRole("listbox", { name: "Minutes" });
  fireEvent.click(within(minutes[range ? 1 : 0]).getByRole("option", { name: "15" }));
  expect(accepted.mock.calls).toEqual([[true]]);
  const expected = range ? ["09:00", "18:15"] : "09:15";
  expect(change.mock.calls.map(([value]) => value)).toEqual([expected]);
  expect(confirmed.mock.calls.map(([value]) => value)).toEqual([expected]);
});

it("moves from a newly disabled minute to its nearest enabled neighbor", () => {
  const select = vi.fn();
  const panel = (blocked: number[]) => <TimePicker defaultValue="09:30" format="HH:mm"
    step={{ minute: 15 }} disabledMinutes={() => blocked} onSelect={select} />;
  const view = render(panel([]));
  const minute = (name: string) => within(view.getByRole("listbox", { name: "Minutes" })).getByRole("option", { name });
  const selected = minute("30");
  selected.focus();
  view.rerender(panel([30]));
  expect(document.activeElement).toBe(selected);
  fireEvent.keyDown(selected, { key: "ArrowUp" });
  expect(document.activeElement).toBe(minute("15"));
  selected.focus();
  fireEvent.keyDown(selected, { key: "ArrowDown" });
  expect(document.activeElement).toBe(minute("45"));
  expect(select).not.toHaveBeenCalled();
});

it("honors a canceled range selection and permits the next uncanceled key", () => {
  const select = vi.fn();
  const view = render(<TimeRangePicker value={["09:00", "18:00"]} format="HH:mm"
    onKeyDownCapture={event => { if (event.key === "Enter") event.preventDefault(); }}
    onSelect={select} />);
  const option = within(view.getAllByRole("listbox", { name: "Minutes" })[1]).getByRole("option", { name: "15" });
  fireEvent.keyDown(option, { key: "Enter" });
  expect(select).not.toHaveBeenCalled();
  fireEvent.keyDown(option, { key: " " });
  expect(select).toHaveBeenCalledExactlyOnceWith(["09:00", "18:15"], [expect.any(Date), expect.any(Date)]);
});

it.each(["readonly", "model", "confirmation"] as const)("uses the current %s after a synchronous selection callback", changed => {
  const initial = ["09:00", "18:00"];
  const replacement = ["07:00", "17:00"];
  const update = vi.fn(), change = vi.fn(), confirm = vi.fn();
  const select = vi.fn(() => flushSync(() => view.rerender(panel(true))));
  function panel(afterSelection = false) {
    return <TimeRangePicker format="HH:mm" step={{ minute: 15 }} 
      value={afterSelection && changed === "model" ? replacement : initial}
      readOnly={afterSelection && changed === "readonly"}
      disableConfirm={!(afterSelection && changed === "confirmation")}
      onSelect={select} onValueChange={update} onChange={change} onConfirm={confirm} />;
  }
  const view = render(panel());
  const option = within(view.getAllByRole("listbox", { name: "Minutes" })[1]).getByRole("option", { name: "15" });
  fireEvent.click(option);
  expect(select.mock.calls).toHaveLength(1);
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
});

it("commits only the newer selection when the callback selects another time", () => {
  const update = vi.fn(), change = vi.fn();
  const selections: Array<(string | undefined)[]> = [];
  const view = render(<TimeRangePicker value={["09:00", "18:00"]} format="HH:mm"
    step={{ minute: 15 }} disableConfirm
    onSelect={next => {
      selections.push(next);
      if (next[1] === "18:15") pickMinute("45");
    }}
    onValueChange={update} onChange={change} />);
  function pickMinute(minute: string) {
    const minutes = within(view.getAllByRole("listbox", { name: "Minutes" })[1]);
    fireEvent.click(minutes.getByRole("option", { name: minute }));
  }
  pickMinute("15");
  expect(selections).toEqual([["09:00", "18:15"], ["09:00", "18:45"]]);
  expect(update).toHaveBeenCalledExactlyOnceWith(["09:00", "18:45"]);
  expect(change).toHaveBeenCalledTimes(1);
});
it("stages a desktop selection and confirms once per request, including unchanged confirmations",()=>{
  const select=vi.fn(),change=vi.fn(),confirm=vi.fn();
  const update = vi.fn();
  const view=render(<TimePicker format="HH:mm" defaultValue="09:15" step={{minute:15}}
    onSelect={select} onValueChange={update} onChange={change} onConfirm={confirm}
    renderActions={scope=><button disabled={!scope.canConfirm} onClick={scope.confirm}>Save</button>}/>);
  fireEvent.click(within(view.getByRole("listbox",{name:"Minutes"})).getByRole("option",{name:"30"}));
  expect(select.mock.calls).toEqual([["09:30",expect.any(Date)]]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.getByText("Save"));fireEvent.click(view.getByText("Save"));
  expect(confirm).toHaveBeenCalledTimes(2);
  expect(update).toHaveBeenCalledExactlyOnceWith("09:30");
  expect(update).toHaveBeenCalledBefore(change);
  expect(change).toHaveBeenCalledTimes(1);
});
it("keeps a partial range draft and waits until the next-day rule permits a reversed pair",()=>{
  const select=vi.fn(),change=vi.fn();
  const update = vi.fn((pair: string[]) => { pair.reverse(); });
  const props={format:"HH:mm",onSelect:select,onChange:change,onValueChange:update};
  const view=render(<TimeRangePicker {...props}/>);
  const endHours=view.getAllByRole("listbox",{name:"Hours"})[1];
  fireEvent.click(within(endHours).getByRole("option",{name:"02"}));
  expect(select.mock.calls[0][0]).toEqual([undefined,"02:00"]);
  fireEvent.click(within(view.getAllByRole("listbox",{name:"Hours"})[0]).getByRole("option",{name:"22"}));
  expect((view.getByRole("button",{name:"确定"}) as HTMLButtonElement).disabled).toBe(true);
  view.rerender(<TimeRangePicker {...props} showNextDay/>);
  fireEvent.click(view.getByRole("button",{name:"确定"}));
  expect(update).toHaveBeenCalledOnce();
  expect(update).toHaveBeenCalledBefore(change);
  expect(change.mock.calls).toEqual([[["22:00","02:00"],[expect.any(Date),expect.any(Date)]]]);
});
it("blocks readonly selection and respects immediate controlled proposals",()=>{
  const change=vi.fn();
  const view=render(<TimePicker value="14:00" format="HH:mm" disableConfirm readOnly onChange={change}/>);
  const option=within(view.getByRole("listbox",{name:"Hours"})).getByRole("option",{name:"16"});
  fireEvent.click(option);expect(change).not.toHaveBeenCalled();
  view.rerender(<TimePicker value="14:00" format="HH:mm" disableConfirm onChange={change}/>);
  fireEvent.click(option);
  expect(change.mock.calls).toEqual([["16:00",expect.any(Date)]]);
  expect(view.queryByRole("button")).toBeNull();
});

it("moves between range endpoints using the live direction without selecting or committing",()=>{
  const select=vi.fn(),change=vi.fn(),confirm=vi.fn();
  const props={defaultValue:["22:15","02:30"],format:"HH:mm",showNextDay:true,onSelect:select,onChange:change,onConfirm:confirm};
  const view=render(<TimeRangePicker {...props} dir="ltr"/>);
  const [start,end]=view.getAllByRole("group");
  const last=within(within(start).getByRole("listbox",{name:"Minutes"})).getByRole("option",{name:"15"});
  const first=within(within(end).getByRole("listbox",{name:"Hours"})).getByRole("option",{name:"02"});
  const startTitle = within(start).getByRole("button",{name:/开始时间.*22:15/});
  const endTitle = within(end).getByRole("button",{name:/结束时间.*02:30/});
  expect(startTitle.getAttribute("aria-pressed")).toBe("true");
  expect(endTitle.textContent).toContain("次日");
  expect(first.closest("ul")?.parentElement?.className).toContain("c-scrollbar-container");
  last.focus();
  fireEvent.keyDown(last,{key:"ArrowRight"});
  expect(document.activeElement).toBe(first);
  expect(endTitle.getAttribute("aria-pressed")).toBe("true");
  view.rerender(<TimeRangePicker {...props} dir="rtl"/>);
  fireEvent.keyDown(first,{key:"ArrowRight",ctrlKey:true});
  expect(document.activeElement).toBe(first);
  fireEvent.keyDown(first,{key:"ArrowRight"});
  expect(document.activeElement).toBe(last);
  expect(select).not.toHaveBeenCalled();expect(change).not.toHaveBeenCalled();expect(confirm).not.toHaveBeenCalled();
});

it("lands on the first enabled end hour when the selected end hour is unavailable",()=>{
  const view=render(<TimeRangePicker defaultValue={["08:00","10:00"]} format="HH:mm" disabledHours={()=>[0,1,10]}/>);
  const [start,end]=view.getAllByRole("group");
  const last=within(within(start).getByRole("listbox",{name:"Minutes"})).getByRole("option",{name:"00"});
  last.focus();fireEvent.keyDown(last,{key:"ArrowRight"});
  expect(document.activeElement).toBe(within(within(end).getByRole("listbox",{name:"Hours"})).getByRole("option",{name:"02"}));
});

it("activates a clicked endpoint while an invalid sibling prevents staging the time", () => {
  const select = vi.fn(), change = vi.fn();
  const view = render(<TimeRangePicker defaultValue={["09:00", "18:00"]} format="HH:mm"
    disabledHours={() => [18]} onSelect={select} onChange={change} />);
  const [start, end] = view.getAllByRole("group");
  const startTitle = within(start!).getByRole("button");
  const endTitle = within(end!).getByRole("button");
  const pick = (panel: HTMLElement, hour: string) => fireEvent.click(
    within(within(panel).getByRole("listbox", { name: "Hours" })).getByRole("option", { name: hour }),
  );
  fireEvent.click(endTitle);
  pick(start!, "10");
  expect(startTitle.getAttribute("aria-pressed")).toBe("true");
  expect(startTitle.textContent).toContain("09:00");
  expect(select).not.toHaveBeenCalled();
  expect((view.getByRole("button", { name: "确定" }) as HTMLButtonElement).disabled).toBe(true);

  pick(end!, "17");
  expect(endTitle.getAttribute("aria-pressed")).toBe("true");
  expect(select.mock.calls.map(([value]) => value)).toEqual([["09:00", "17:00"]]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", { name: "确定" }));
  expect(change.mock.calls.map(([value]) => value)).toEqual([["09:00", "17:00"]]);
});

it("switches endpoint and part layouts without selecting or committing a standalone draft",()=>{
  const select=vi.fn(),change=vi.fn();
  const props={defaultValue:["09:10:20","18:30:40"],onSelect:select,onChange:change};
  const view=render(<TimeRangePicker {...props} rangeGrouping="endpoint"/>);
  const end=view.getByRole("button", { name: "18:30:40" });
  expect(end.getAttribute("aria-description")).toBe("结束时间");
  fireEvent.click(end);
  expect(end.getAttribute("aria-pressed")).toBe("true");
  expect(view.getAllByRole("listbox")).toHaveLength(3);
  expect(within(view.getByRole("group")).queryByRole("button")).toBeNull();
  expect(select).not.toHaveBeenCalled();
  view.rerender(<TimeRangePicker {...props} rangeGrouping="part"/>);
  expect(view.getAllByRole("listbox")).toHaveLength(6);
  expect(change).not.toHaveBeenCalled();
});

it("keeps the single panel empty when removing a controlled value after using a default", () => {
  const confirm = vi.fn();
  const props = {defaultValue: "08:00", format: "HH:mm", onConfirm: confirm};
  const view = render(<TimePicker {...props}/>);
  view.rerender(<TimePicker {...props} value="16:00"/>);
  view.rerender(<TimePicker {...props}/>);
  const save = view.getAllByRole("button").at(-1) as HTMLButtonElement;
  expect(save.disabled).toBe(true);
  fireEvent.click(save);
  expect(confirm).not.toHaveBeenCalled();
});

it("uses the updated external range even when the parent reuses its array", () => {
  const confirm = vi.fn(), change = vi.fn();
  const values = [new Date(2026, 11, 2, 8), new Date(2026, 11, 2, 15)];
  const panel = () => <TimeRangePicker value={values} format="HH:mm" onChange={change} onConfirm={confirm}/>;
  const view = render(panel());
  fireEvent.click(within(view.getAllByRole("listbox", {name:"Hours"})[0]).getByRole("option", {name:"09"}));
  values[1].setHours(18);
  view.rerender(panel());
  fireEvent.click(view.getByRole("button",{name:"确定"}));
  expect(confirm.mock.lastCall?.[0]).toEqual(["08:00", "18:00"]);
  expect(change).not.toHaveBeenCalled();
});

it("updates the column prefix and keeps cross-endpoint keyboard focus after a provider change", () => {
  const draw = (prefixCls: string) => <ConfigProvider prefixCls={prefixCls}>
    <TimeRangePicker format="HH:mm" defaultValue={["09:15", "15:30"]} />
  </ConfigProvider>;
  const view = render(draw("work"));
  const lists = view.getAllByRole("listbox");
  const minute = within(lists[1]).getByRole("option", { name: "15" });
  expect(minute.classList.contains("work-timepicker-cell-selected")).toBe(true);
  expect(view.container.querySelector(".work-timepicker-footer-btn-wrapper")).toBeTruthy();
  view.rerender(draw("local"));
  expect(minute.classList.contains("local-timepicker-cell-selected")).toBe(true);
  fireEvent.keyDown(minute, { key: "ArrowRight" });
  expect(document.activeElement).toBe(within(lists[2]).getByRole("option", { name: "15" }));
});

it("revalidates a pending time against changed step and disabled-hour rules", () => {
  const update = vi.fn(), confirm = vi.fn(), select = vi.fn();
  const picker = (coarse: boolean, blocked: boolean) => <TimePicker format="HH:mm" value="09:30"
    step={{ minute: coarse ? 30 : 15 }} disabledHours={() => blocked ? [9] : []}
    onValueChange={update} onSelect={select} onConfirm={confirm}
    renderActions={scope => <button disabled={!scope.canConfirm} onClick={scope.confirm}>Save</button>} />;
  const view = render(picker(false, false));
  const minute = within(view.getAllByRole("listbox")[1]).getByRole("option", { name: "15" });
  fireEvent.click(minute);
  expect(select).toHaveBeenCalledExactlyOnceWith("09:15", expect.any(Date));
  expect(update).not.toHaveBeenCalled();

  for (const [coarse, blocked] of [[true, false], [false, true]] as const) {
    view.rerender(picker(coarse, blocked));
    const save = view.getByRole("button", { name: "Save" });
    expect(save.hasAttribute("disabled")).toBe(true);
    fireEvent.click(save);
    expect(update).not.toHaveBeenCalled();
    expect(confirm).not.toHaveBeenCalled();
  }
  view.rerender(picker(false, false));
  fireEvent.click(view.getByRole("button", { name: "Save" }));
  expect(update).toHaveBeenCalledExactlyOnceWith("09:15");
  expect(confirm).toHaveBeenCalledExactlyOnceWith("09:15", expect.any(Date));
});

it.each([
  [false, false], [true, false], [false, true], [true, true],
] as const)("applies consecutive unit changes to the current draft (range=%s, minute becomes disabled=%s)", (range, minuteBlocked) => {
  const select = vi.fn(), update = vi.fn(), confirm = vi.fn();
  const props = {
    format: "HH:mm", step: { minute: 15 },
    disabledMinutes: (hour?: number) => minuteBlocked && hour === 19 ? [30] : [],
    onSelect: select, onValueChange: update, onConfirm: confirm,
    renderActions: (actions: { confirm(): boolean }) => (
      <button onClick={actions.confirm}>Save time</button>
    ),
  };
  const view = render(range
    ? <TimeRangePicker {...props} defaultValue={["09:00", "18:00"]} />
    : <TimePicker {...props} defaultValue="18:00" />);
  const index = range ? 1 : 0;
  const hour = within(view.getAllByRole("listbox", { name: "Hours" })[index]).getByRole("option", { name: "19" });
  const minute = within(view.getAllByRole("listbox", { name: "Minutes" })[index]).getByRole("option", { name: "30" });
  const save = view.getByRole("button", { name: "Save time" });
  const expectedHour = range ? ["09:00", "19:00"] : "19:00";
  const expectedBoth = range ? ["09:00", "19:30"] : "19:30";

  act(() => {
    fireEvent.click(hour);
    fireEvent.click(minute);
    fireEvent.click(save);
  });

  expect(select.mock.calls.map(([value]) => value)).toEqual(minuteBlocked ? [expectedHour] : [expectedHour, expectedBoth]);
  const committed = minuteBlocked ? expectedHour : expectedBoth;
  expect(update).toHaveBeenCalledExactlyOnceWith(committed);
  expect(confirm.mock.calls.map(([value]) => value)).toEqual([committed]);
});
