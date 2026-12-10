import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useState } from "react";
import { flushSync } from "react-dom";
import { DateRange, DateRangePicker, dateRangePickerProps, dateRangeProps } from "../../date-range";
import { Date as DateField, DatePicker } from "../index";
import { DatePanel } from "../DatePanel";
import { ConfigProvider } from "../../config-provider";
import { cedarEnUS } from "../../locale";
afterEach(cleanup);

it("keeps an icon-triggered editor disabled when its action button is removed", async () => {
  const open = vi.fn(), update = vi.fn();
  const view = render(<fieldset disabled>
    <DateField editMode="click" openTriggerTarget="icon" aria-label="Travel date" defaultValue="2026-12-02"
      onOpenChange={open} onValueChange={update} />
  </fieldset>);
  const group = view.container.querySelector("fieldset")!;
  const action = () => screen.getByRole("button", { name: "编辑：Travel date" });
  const day = (label: string) => within(screen.getByRole("dialog")).getByRole("button", { name: label });

  expect(screen.getByRole("textbox", { name: "Travel date" }).getAttribute("aria-disabled")).toBe("true");
  expect(screen.queryByRole("button")).toBeNull();
  expect(open).not.toHaveBeenCalled();

  await act(async () => { group.disabled = false; });
  fireEvent.click(action());
  fireEvent.click(day("2026-12-03"));
  expect(day("2026-12-03").classList.contains("c-picker-cell-selected")).toBe(true);
  await act(async () => {
    group.disabled = true;
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "确定" }));
  });
  expect(open.mock.calls).toEqual([[true], [false]]);
  expect(update).not.toHaveBeenCalled();
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();

  await act(async () => { group.disabled = false; });
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(action());
  expect(day("2026-12-02").classList.contains("c-picker-cell-selected")).toBe(true);
  expect(day("2026-12-03").classList.contains("c-picker-cell-selected")).toBe(false);
});

it("drops the pending commit if the owner removes the picker during onSelect", () => {
  const model = vi.fn(), change = vi.fn(), confirm = vi.fn();
  const select = vi.fn();
  function Owner() {
    const [visible, setVisible] = useState(true);
    return visible ? <DatePicker defaultValue="2026-04-10" defaultPickerValue="2026-04-10"
      disableConfirm onValueChange={model} onChange={change} onConfirm={confirm}
      onSelect={value => { select(value); flushSync(() => setVisible(false)); }} /> : <p>Picker removed</p>;
  }
  render(<Owner />);
  fireEvent.click(screen.getByRole("button", { name:"2026-04-11" }));
  expect(select).toHaveBeenCalledExactlyOnceWith("2026-04-11");
  expect(screen.getByText("Picker removed")).toBeTruthy();
  expect(model).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
});

it("does not navigate to a shortcut if its select callback makes the picker read-only", () => {
  const previousNavigation = vi.fn(), nextNavigation = vi.fn();
  const previousShortcut = vi.fn(), nextShortcut = vi.fn();
  const shortcut = { label: "Later date", value: "2026-08-14" };
  function Picker() {
    const [readonly, setReadonly] = useState(false);
    return <DatePicker readonly={readonly} disableConfirm={false}
      value="2026-04-10" defaultPickerValue="2026-04-10" shortcuts={[shortcut]}
      onSelect={() => flushSync(() => setReadonly(true))}
      onPickerValueChange={readonly ? nextNavigation : previousNavigation}
      onSelectShortcut={readonly ? nextShortcut : previousShortcut} />;
  }
  render(<Picker />);

  fireEvent.click(screen.getByRole("button", { name: shortcut.label }));

  expect(screen.getByRole("button", { name: "2026-04-10" })).toBeTruthy();
  expect(previousNavigation).not.toHaveBeenCalled();
  expect(nextNavigation).not.toHaveBeenCalled();
  expect(previousShortcut).not.toHaveBeenCalled();
  expect(nextShortcut).toHaveBeenCalledExactlyOnceWith(shortcut);
});

it("puts standalone and hosted single date-time panels in the responsive calendar container", () => {
  const { container } = render(<>
    <DatePicker showTime />
    <DateField showTime editMode="direct" open popupContainer={false} />
    <DateRangePicker showTime />
  </>);
  const calendars = [...container.querySelectorAll(".c-picker-container-panel-only")];
  expect(calendars).toHaveLength(2);
  for (const calendar of calendars) {
    expect(calendar.querySelector(".c-panel-date-inner")).not.toBeNull();
    expect(calendar.querySelector(".c-panel-date-timepicker")).not.toBeNull();
  }
  expect(container.querySelector(".c-picker-range-container-panel-only")).not.toBeNull();
});

function endpointButton(description: string) {
  const button = document.querySelector<HTMLButtonElement>(`.c-range-grouping-summary button[aria-description="${description}"]`);
  if (!button) throw new Error("Missing endpoint button: " + description);
  return button;
}

it("uses part grouping in both calendar and clock views when the range panel has no grouping option", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 11, 7, 14));
    const select = vi.fn(), change = vi.fn();
    const { container } = render(<DatePanel range showTime disableConfirm={false}
      defaultValue={["2026-12-04 16:00:00", "2026-12-05 18:00:00"]} onSelect={select} onChange={change} />);
    expect(container.querySelectorAll(".c-panel-date-inner")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: /^选择时间(?: |$)/ }));
    expect(screen.getAllByRole("listbox")).toHaveLength(6);
    fireEvent.click(screen.getByRole("button", { name: "选择日期 2026-12-04 – 2026-12-05" }));
    expect(container.querySelectorAll(".c-panel-date-inner")).toHaveLength(2);
    expect(select).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "此刻" }));
    const expected = ["2026-12-05 18:00:00", "2026-12-07 14:00:00"];
    expect(select.mock.calls.map(([value]) => value)).toEqual([expected]);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "确定" }));
    expect(change.mock.calls.map(([value]) => value)).toEqual([expected]);
  } finally { vi.useRealTimers(); }
});

it("publishes matching select, change and confirm payloads on same-event immediate selection", () => {
  const calls: string[] = [];
  function event(name: string) {
    return (value: unknown, date: unknown, text: unknown) => {
      calls.push(name);
      expect(value).toBe("2026-12-01");
      expect(date).toBeInstanceOf(Date);
      expect(text).toBe("01/12/2026");
    };
  }
  render(
    <DatePanel
      showNowButton={false}
      format="DD/MM/YYYY"
      valueFormat="YYYY-MM-DD"
      onSelect={event("select")}
      onChange={event("change")}
      onConfirm={event("confirm")}
    >
      {({ select }) => (
        <button onClick={() => select("2026-12-01")}>pick</button>
      )}
    </DatePanel>,
  );
  fireEvent.click(screen.getByText("pick"));
  expect(calls).toEqual(["select", "change", "confirm"]);
});
it("stages a shortcut until explicit confirmation and blocks a locked endpoint", () => {
  const onChange = vi.fn(),
    onConfirm = vi.fn(),
    onSelectShortcut = vi.fn();
  render(
    <DatePanel
      range
      defaultValue={["2026-01-03", "2026-01-04"]}
      disabled={[true, false]}
      disableConfirm={false}
      shortcuts={[
        { label: "invalid", value: ["2026-01-02", "2026-01-06"] },
        { label: "later", value: ["2026-01-03", "2026-01-06"] },
      ]}
      onChange={onChange}
      onConfirm={onConfirm}
      onSelectShortcut={onSelectShortcut}
      actions={({ confirm, disabled }) => (
        <button disabled={disabled} onClick={confirm}>
          save
        </button>
      )}
    >
      {({ value }) => <output>{JSON.stringify(value)}</output>}
    </DatePanel>,
  );
  fireEvent.click(screen.getByText("invalid"));
  expect(onSelectShortcut).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("later"));
  expect(onSelectShortcut).toHaveBeenCalledTimes(1);
  expect(screen.getByText('["2026-01-03","2026-01-06"]')).toBeTruthy();
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("save"));
  fireEvent.click(screen.getByText("save"));
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onConfirm.mock.calls).toEqual(onChange.mock.calls);
});

it("selects the current civil week in the panel time zone and stages it until confirmation", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-06T18:00:00Z"));
  try {
    const onSelect = vi.fn(),
      onChange = vi.fn();
    const options = {
      type: "week" as const,
      timeZone: "Asia/Shanghai",
      dayStartOfWeek: 1,
      valueFormat: "YYYY-MM-DD",
      disableConfirm: false,
      onSelect,
      onChange,
    };
    const footer = ({
      selectNow,
      confirm,
      nowDisabled,
      disabled,
    }: import("../DatePanelActions").DateActionScope) => (
      <>
        <button disabled={nowDisabled} onClick={selectNow}>
          now
        </button>
        <button disabled={disabled} onClick={confirm}>
          apply
        </button>
      </>
    );
    const { rerender } = render(
      <DatePanel {...options} actions={footer}>
        {() => null}
      </DatePanel>,
    );
    fireEvent.click(screen.getByText("now"));
    expect(onSelect.mock.calls[0]?.[0]).toBe("2026-12-07");
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByText("apply"));
    expect(onChange.mock.calls[0]?.[0]).toBe("2026-12-07");
    rerender(
      <DatePanel {...options} min="2027-01-01" actions={footer}>
        {() => null}
      </DatePanel>,
    );
    expect((screen.getByText("now") as HTMLButtonElement).disabled).toBe(true);
  } finally {
    vi.useRealTimers();
  }
});

it("navigates the actual calendar across a month boundary, stages the civil day and confirms its timestamp", () => {
  const onSelect = vi.fn(),
    onChange = vi.fn(),
    onPickerValueChange = vi.fn();
  render(
    <DatePanel
      defaultPickerValue={Date.parse("2024-02-10T12:00:00Z")}
      valueFormat="timestamp"
      timeZone="America/Los_Angeles"
      disableConfirm={false}
      dayStartOfWeek={1}
      showNowButton={false}
      actions={({ confirm, disabled }) => (
        <button disabled={disabled} onClick={confirm}>
          save
        </button>
      )}
      onSelect={onSelect}
      onChange={onChange}
      onPickerValueChange={onPickerValueChange}
    />,
  );
  expect(document.querySelectorAll("[data-temporal-cell]")).toHaveLength(42);
  const day = screen.getByRole("button", { name: "2024-03-01" });
  fireEvent.click(day);
  expect(onPickerValueChange).toHaveBeenCalledTimes(1);
  expect(document.querySelector(".c-picker-header-title")?.textContent).toBe("2024-03");
  expect(onSelect.mock.calls[0]?.[0]).toBe(Date.parse("2024-03-01T08:00:00Z"));
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("save"));
  expect(onChange.mock.calls).toEqual(onSelect.mock.calls);
});
it("moves focus around disabled cells in RTL and toggles multiple days without selecting during navigation", () => {
  const onChange = vi.fn();
  render(
    <div dir="rtl">
      <DatePanel
        multiple
        defaultValue={["2024-02-26"]}
        defaultPickerValue="2024-02-10"
        disabledDate={(date) => date.getDate() === 27}
        onChange={onChange}
      />
    </div>,
  );
  const button = (date: string) =>
    screen.getByRole("button", { name: "2024-02-" + date });
  button("26").focus();
  fireEvent.keyDown(button("26"), { key: "ArrowLeft" });
  expect(document.activeElement).toBe(button("28"));
  fireEvent.keyDown(button("28"), { key: "ArrowUp" });
  expect(document.activeElement).toBe(button("21"));
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(button("28"));
  fireEvent.click(button("26"));
  expect(onChange.mock.calls.map((call) => call[0])).toEqual([
    ["2024-02-26", "2024-02-28"],
    ["2024-02-28"],
  ]);
});

it("moves the current-day marker at the panel zone's midnight without publishing a selection", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-03-09T06:59:59Z"));
  const onChange = vi.fn();
  try {
    const { unmount } = render(
      <DatePanel
        timeZone="America/Los_Angeles"
        defaultPickerValue="2026-03-08"
        onChange={onChange}
      />,
    );
    expect(
      screen
        .getByRole("button", { name: "2026-03-08" })
        .getAttribute("aria-current"),
    ).toBe("date");
    act(() => vi.advanceTimersByTime(1000));
    expect(
      screen
        .getByRole("button", { name: "2026-03-09" })
        .getAttribute("aria-current"),
    ).toBe("date");
    expect(
      screen
        .getByRole("button", { name: "2026-03-08" })
        .hasAttribute("aria-current"),
    ).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
    unmount();
  } finally {
    vi.useRealTimers();
  }
});

it("stages the current date for the unlocked endpoint until explicit confirmation", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2025, 0, 15, 10));
  try {
    const change = vi.fn(), select = vi.fn();
    render(<DateRangePicker value={["2025-01-01","2025-01-20"]} disabled={[true,false]}
      disableConfirm onSelect={select} onChange={change}/>);
    fireEvent.click(screen.getByRole("button",{name:/现在|此刻|当前|now/i}));
    expect(select.mock.calls[0][0]).toEqual(["2025-01-01","2025-01-15"]);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button",{name:/确定|确认|confirm/i}));
    expect(change.mock.calls[0][0]).toEqual(["2025-01-01","2025-01-15"]);
  } finally { vi.useRealTimers(); }
});

it.each(["calendar", "shortcut"] as const)("keeps a synchronous %s selection uncommitted after choosing Now", source => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2025, 0, 15, 10));
  try {
    const original = ["2025-01-01", "2025-01-20"];
    const followUp = ["2025-01-01", "2025-01-22"];
    const change = vi.fn(), confirm = vi.fn(), shortcut = vi.fn();
    const select = vi.fn(() => {
      if (select.mock.calls.length === 1) {
        fireEvent.click(screen.getByRole("button", { name: source === "calendar" ? followUp[1] : "Extend range" }));
      }
    });
    render(<DateRangePicker defaultValue={original} disabled={[true, false]} disableConfirm
      shortcuts={[{ label: "Extend range", value: followUp }]} onSelectShortcut={shortcut}
      onSelect={select} onChange={change} onConfirm={confirm} />);

    fireEvent.click(screen.getByRole("button", { name: "此刻" }));

    expect(select.mock.calls).toHaveLength(2);
    expect(select).toHaveBeenLastCalledWith(followUp, [expect.any(Date), expect.any(Date)], followUp);
    expect(shortcut).toHaveBeenCalledTimes(source === "shortcut" ? 1 : 0);
    expect(change).not.toHaveBeenCalled();
    expect(confirm).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "确定" }));
    expect(change).toHaveBeenCalledExactlyOnceWith(followUp, [expect.any(Date), expect.any(Date)], followUp);
    expect(confirm).toHaveBeenCalledExactlyOnceWith(followUp, [expect.any(Date), expect.any(Date)], followUp);
  } finally {
    vi.useRealTimers();
  }
});

it.each([
  [undefined, "17:37:20", "09:00:00"],
  [false, "09:00:00", "17:37:20"],
] as const)("orders a future start and Now before confirmation (exchangeTime=%s)", (exchangeTime, start, end) => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 4, 17, 37, 20));
  try {
    const change = vi.fn(), select = vi.fn();
    render(<DateRangePicker showTime disableConfirm={false} exchangeTime={exchangeTime}
      defaultValue={["2026-12-02 09:00:00", "2026-12-05 18:00:00"]} onSelect={select} onChange={change}/>);
    fireEvent.click(screen.getByRole("button", {name: "2026-12-10"}));
    fireEvent.click(screen.getByRole("button", {name: "此刻"}));
    const expected = [`2026-12-04 ${start}`, `2026-12-10 ${end}`];
    expect(select.mock.lastCall?.[0]).toEqual(expected);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", {name: "确定"}));
    expect(change.mock.lastCall?.[0]).toEqual(expected);
  } finally { vi.useRealTimers(); }
});

it.each([false, true])("completes consecutive calendar selections in one batch (showTime=%s)", showTime => {
  const select = vi.fn(), change = vi.fn();
  const first = "2026-10-20";
  const second = "2026-10-25";
  const model = (day: string, end = false) => showTime ? day + (end ? " 18:45:00" : " 09:30:00") : day;
  render(<DateRangePicker showTime={showTime} rangeGrouping="part" disableConfirm={false}
    pickerValue={[model(first), model("2026-11-01")]} value={[model("2026-10-18"), model("2026-10-28", true)]}
    onSelect={select} onChange={change} />);
  act(() => {
    fireEvent.click(screen.getByRole("button", {name: first}));
    fireEvent.click(screen.getByRole("button", {name: second}));
    fireEvent.click(screen.getByRole("button", {name: "确定"}));
  });
  const complete = [model(first), model(second, true)];
  expect(select.mock.calls.map(([value]) => value)).toEqual([[model(first)], complete]);
  expect(change.mock.calls.map(([value]) => value)).toEqual([complete]);
});

it("keeps an updated endpoint when a selection callback chooses Now for the other endpoint", () => {
  vi.useFakeTimers({toFake: ["Date"]});
  try {
    vi.setSystemTime(new Date(2026, 9, 22, 12, 0, 0));
    const select = vi.fn(), change = vi.fn();
    render(<DateRangePicker showTime disableConfirm={false}
      value={["2026-10-20 09:30:00", "2026-10-25 18:00:00"]} onChange={change}
      onSelect={value => {
        select(value);
        if (Array.isArray(value) && value[0] === "2026-10-20 10:30:00" && value[1] === "2026-10-25 18:00:00") {
          fireEvent.click(screen.getByRole("button", {name: "此刻"}));
        }
      }} />);
    fireEvent.click(screen.getByRole("button", {name: /^选择时间(?: |$)/}));
    fireEvent.click(screen.getByRole("button", {name: /结束时间.*18:00/}));
    const startHours = screen.getAllByRole("listbox", {name: "Hours"})[0]!;
    fireEvent.click(within(startHours).getByRole("option", {name: "10"}));
    expect(select.mock.calls.map(([value]) => value)).toEqual([
      ["2026-10-20 10:30:00", "2026-10-25 18:00:00"],
      ["2026-10-20 10:30:00", "2026-10-22 12:00:00"],
    ]);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", {name: "确定"}));
    expect(change.mock.calls.map(([value]) => value)).toEqual([["2026-10-20 10:30:00", "2026-10-22 12:00:00"]]);
  } finally { vi.useRealTimers(); }
});

it.each([true, false])("keeps the configured confirmation behavior after replacing a Now draft (immediate=%s)", immediate => {
  vi.useFakeTimers({toFake: ["Date"]});
  try {
    vi.setSystemTime(new Date(2026, 9, 22, 12, 0, 0));
    const change = vi.fn(), confirm = vi.fn();
    const picker = (value: string[]) => <DateRangePicker rangeGrouping="endpoint" disableConfirm={immediate}
      value={value} pickerValue={["2026-10-01", "2026-11-01"]} onChange={change} onConfirm={confirm} />;
    const view = render(picker(["2026-10-20", "2026-10-25"]));

    fireEvent.click(screen.getByRole("button", {name: "此刻"}));
    expect(screen.getByRole("button", {name: "确定"})).toBeTruthy();
    expect(change).not.toHaveBeenCalled();

    view.rerender(picker(["2026-10-21", "2026-10-27"]));
    expect(change).not.toHaveBeenCalled();
    expect(confirm).not.toHaveBeenCalled();
    expect(Boolean(screen.queryByRole("button", {name: "确定"}))).toBe(!immediate);
    fireEvent.click(screen.getByRole("button", {name: "2026-10-23"}));
    expect(change).toHaveBeenCalledTimes(immediate ? 1 : 0);
    if (!immediate) {
      fireEvent.click(screen.getByRole("button", {name: "确定"}));
    }
    const expected = [["2026-10-23", "2026-10-27"]];
    expect(change.mock.calls.map(([value]) => value)).toEqual(expected);
    expect(confirm.mock.calls.map(([value]) => value)).toEqual(expected);
  } finally { vi.useRealTimers(); }
});

it("displays a reversed current-date draft and prevents its confirmation", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2025, 0, 15, 10));
  try {
    const change = vi.fn(), select = vi.fn();
    render(<DateRangePicker rangeGrouping="endpoint" defaultValue={["2025-01-01","2025-01-10"]} onSelect={select} onChange={change}/>);
    fireEvent.click(screen.getByRole("button",{name:/现在|此刻|当前|now/i}));
    expect(select.mock.calls[0][0]).toEqual(["2025-01-15","2025-01-10"]);
    expect(screen.getByRole("alert").textContent).toMatch(/结束日期|End date/);
    expect((screen.getByRole("button",{name:/确定|确认|confirm/i}) as HTMLButtonElement).disabled).toBe(true);
    expect(change).not.toHaveBeenCalled();
  } finally { vi.useRealTimers(); }
});

it("edits each endpoint in one calendar and keeps reversed dates as uncommitted drafts", () => {
  const change = vi.fn(), select = vi.fn();
  const view = render(<DateRangePicker rangeGrouping="endpoint" disableConfirm={false}
    value={["2026-10-20","2026-10-25"]} onChange={change} onSelect={select}/>);
  expect(view.container.querySelectorAll(".c-panel-date-inner")).toHaveLength(1);
  const choose = (date:string) => fireEvent.click(screen.getByRole("button",{name:date}));
  choose("2026-10-28");
  expect(select.mock.calls.at(-1)?.[0]).toEqual(["2026-10-28","2026-10-25"]);
  expect(screen.getByRole("alert")).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(endpointButton("结束日期"));
  choose("2026-10-30");
  expect(select.mock.calls.at(-1)?.[0]).toEqual(["2026-10-28","2026-10-30"]);
  expect(screen.queryByRole("alert")).toBeNull();
  fireEvent.click(screen.getByRole("button",{name:"确定"}));
  expect(change.mock.calls[0][0]).toEqual(["2026-10-28","2026-10-30"]);
});

it.each([false, true])("marks only the edited endpoint in the calendar (showTime=%s)", showTime => {
  const change = vi.fn();
  render(<DateRangePicker rangeGrouping="endpoint" showTime={showTime} disableConfirm={false}
    value={showTime ? ["2026-10-20 09:30:00", "2026-10-25 18:45:00"] : ["2026-10-20", "2026-10-25"]}
    onChange={change} />);
  const day = (name: string) => screen.getAllByRole("button", {name})
    .find(cell => cell.hasAttribute("data-temporal-cell"))!;
  expect(day("2026-10-20").getAttribute("aria-pressed")).toBe("true");
  expect(day("2026-10-25").getAttribute("aria-pressed")).toBe("false");
  expect(day("2026-10-20").classList.contains("c-picker-cell-selected")).toBe(true);
  expect(day("2026-10-22").classList.contains("c-picker-cell-in-range")).toBe(false);

  fireEvent.click(endpointButton(showTime ? "结束时间" : "结束日期"));
  expect(day("2026-10-20").getAttribute("aria-pressed")).toBe("false");
  expect(day("2026-10-25").getAttribute("aria-pressed")).toBe("true");
  expect(day("2026-10-25").classList.contains("c-picker-cell-selected")).toBe(true);
  expect(change).not.toHaveBeenCalled();
});

it("supports independent range defaults and allows an explicit grouping override", () => {
  expect(dateRangePickerProps.rangeGrouping.default).toBe("part");
  expect(dateRangeProps.separator.default).toBe(" ~ ");
  DateRangePicker.setPropsDefaults({rangeGrouping:"endpoint"});
  try {
    const view = render(<DateRangePicker disabled={[true,false]}/>);
    expect(endpointButton("开始日期").getAttribute("disabled")).not.toBeNull();
    expect(endpointButton("结束日期").getAttribute("aria-pressed")).toBe("true");
    view.rerender(<DateRangePicker rangeGrouping="part"/>);
    expect(view.container.querySelectorAll(".c-panel-date-inner")).toHaveLength(2);
  } finally { DateRangePicker.setPropsDefaults({rangeGrouping:undefined}); }
});

it("offers half-hour times for the active endpoint and honors endpoint-specific restrictions", () => {
  const select=vi.fn(), change=vi.fn();
  render(<DateRangePicker rangeGrouping="endpoint" showTime disableConfirm={false}
    defaultValue={["2026-12-02 09:17:12","2026-12-05 18:00:00"]} onSelect={select} onChange={change}
    disabledTime={(_date,side)=>({disabledHours:()=>side==="end" ? [10] : []})}/>);
  expect(screen.getAllByRole("option")).toHaveLength(48);
  fireEvent.click(screen.getByRole("option",{name:"09:30"}));
  expect(select.mock.calls.at(-1)?.[0]).toEqual(["2026-12-02 09:30:00","2026-12-05 18:00:00"]);
  fireEvent.click(endpointButton("结束时间"));
  const excluded=screen.getByRole("option",{name:"10:00"});
  expect(excluded.getAttribute("aria-disabled")).toBe("true");
  fireEvent.click(excluded);
  expect(select).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("option",{name:"18:30"}));
  expect(select.mock.calls.at(-1)?.[0]).toEqual(["2026-12-02 09:30:00","2026-12-05 18:30:00"]);
  fireEvent.click(screen.getByRole("button",{name:/^选择时间(?: |$)/}));
  expect(screen.getAllByRole("listbox")).toHaveLength(3);
  expect(change).not.toHaveBeenCalled();
});

it("filters shortcut rows per endpoint and selects an exact second only on activation", () => {
  const onSelect = vi.fn(), onChange = vi.fn();
  render(<DateRangePicker rangeGrouping="endpoint" showTime disableConfirm={false}
    defaultValue={["2026-12-02 08:30:12", "2026-12-05 18:00:00"]}
    timePickerProps={{hideDisabledOptions:true, step:{hour:2}}}
    disabledTime={(_date, side) => ({disabledHours:() => side === "end" ? [10] : []})}
    onSelect={onSelect} onChange={onChange}/>);
  expect(screen.queryByRole("option", {name:"09:30"})).toBeNull();
  expect(screen.getByRole("option", {name:"08:30", selected:false})).toBeTruthy();
  expect(screen.queryAllByRole("option", {selected:true})).toHaveLength(0);
  fireEvent.click(endpointButton("结束时间"));
  expect(screen.queryByRole("option", {name:"10:00"})).toBeNull();
  const initial = screen.getByRole("option", {name:"18:00", selected:true});
  initial.focus();
  fireEvent.keyDown(initial, {key:"ArrowDown"});
  const next = screen.getByRole("option", {name:"18:30"});
  expect(document.activeElement).toBe(next);
  expect(onSelect).not.toHaveBeenCalled();
  fireEvent.keyDown(next, {key:"Enter"});
  expect(onSelect.mock.lastCall?.[0]).toEqual(["2026-12-02 08:30:12", "2026-12-05 18:30:00"]);
  expect(onChange).not.toHaveBeenCalled();
});

it.each([
  [false, "09:30:00", "18:45:00"],
  [true, "18:45:00", "09:30:00"],
] as const)("retains a reversed calendar draft across grouping changes (exchangeTime=%s)", (exchangeTime, start, end) => {
  const onSelect = vi.fn();
  const onChange = vi.fn();
  const props = {
    showTime: true, disableConfirm: false, exchangeTime, onSelect, onChange,
    defaultValue: ["2026-10-20 09:30:00", "2026-10-25 18:45:00"],
  };
  const view = render(<DateRangePicker {...props}/>);
  fireEvent.click(screen.getByRole("button", {name: "2026-10-24"}));
  fireEvent.click(screen.getByRole("button", {name: "2026-10-21"}));
  const expected = [`2026-10-21 ${start}`, `2026-10-24 ${end}`];
  expect(onSelect.mock.calls.at(-1)?.[0]).toEqual(expected);
  fireEvent.click(screen.getByRole("button", {name: /^选择时间(?: |$)/}));
  expect(screen.getAllByRole("listbox")).toHaveLength(6);
  view.rerender(<DateRangePicker {...props} rangeGrouping="endpoint"/>);
  expect(screen.getAllByRole("listbox")).toHaveLength(3);
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name: "确定"}));
  expect(onChange.mock.calls[0]?.[0]).toEqual(expected);
});

it("checks the edited endpoint's restrictions in either visible month", () => {
  render(<DateRangePicker disableConfirm={false}
    defaultValue={["2026-10-12", "2026-11-20"]}
    disabledDate={(date, side) => date.getDate() === (side === "start" ? 15 : 16)}/>);
  const cell = (label: string) => screen.getByRole("button", {name: label}) as HTMLButtonElement;
  expect(cell("2026-11-15").disabled).toBe(true);
  expect(cell("2026-11-16").disabled).toBe(false);
  fireEvent.click(cell("2026-11-17"));
  expect(cell("2026-10-15").disabled).toBe(false);
  expect(cell("2026-10-16").disabled).toBe(true);
});

it("places bottom shortcuts between the calendar and its confirmation controls", () => {
  const change = vi.fn(), shortcut = vi.fn();
  const panel = (position: "bottom" | "right") => <DateRangePicker shortcutsPosition={position}
    shortcuts={[{ label: "February", value: ["2026-02-01", "2026-02-14"] }]}
    disableConfirm={false} onChange={change} onSelectShortcut={shortcut}/>;
  const view = render(panel("bottom"));
  const presets = screen.getByRole("button", { name: "February" }).parentElement!;
  const body = view.container.querySelector(".c-date-panel__body")!;
  expect(body.lastElementChild).toBe(presets);
  expect(body.nextElementSibling).toBe(view.container.querySelector(".c-date-panel-actions"));
  fireEvent.click(screen.getByRole("button", { name: "February" }));
  expect(shortcut).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  view.rerender(panel("right"));
  const side = view.container.querySelector(".c-date-shortcuts--right");
  expect(side?.parentElement).toBe(view.container.firstElementChild);
});

it("follows a shadow host direction after changing month without committing a day", () => {
  const host = document.createElement("section");
  const mount = document.createElement("div");
  const shadow = host.attachShadow({ mode: "open" });
  shadow.append(mount);
  document.body.append(host);
  const change = vi.fn();
  const ui = (month: string) => <DatePanel pickerValue={month} onChange={change} />;
  const view = render(ui("2026-12-01"), { container: mount, baseElement: mount });
  try {
    view.rerender(ui("2027-01-01"));
    const day = (n: number) => view.getByRole("button", { name: "2027-01-" + n });
    day(12).focus();
    host.dir = "rtl";
    fireEvent.keyDown(day(12), { key: "ArrowRight" });
    expect(shadow.activeElement).toBe(day(11));
    host.dir = "ltr";
    fireEvent.keyDown(day(11), { key: "ArrowRight" });
    expect(shadow.activeElement).toBe(day(12));
    expect(change).not.toHaveBeenCalled();
  } finally {
    view.unmount();
    host.remove();
  }
});

it("realigns the quick-time column when filtering replaces the option at the same index", () => {
  const measured: string[] = [];
  const measure = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    if (this.matches(".c-range-quick-time [role=option]")) measured.push(this.textContent ?? "");
    return new DOMRect();
  });
  try {
    const onSelect = vi.fn();
    const draw = (hour: number) => <DateRangePicker
      rangeGrouping="endpoint" showTime disableConfirm={false}
      defaultValue={["2026-12-02 09:17:12", "2026-12-05 18:00:00"]}
      timePickerProps={{ hideDisabledOptions: true }}
      disabledTime={() => ({
        disabledHours: () => Array.from({ length: 24 }, (_, value) => value).filter(value => value !== hour),
        disabledMinutes: () => [hour === 9 ? 0 : 30],
      })}
      onSelect={onSelect}
    />;
    const view = render(draw(9));
    expect(screen.getAllByRole("option").map(option => option.textContent)).toEqual(["09:30"]);
    expect(measured.at(-1)).toBe("09:30");

    view.rerender(draw(10));
    expect(screen.getAllByRole("option").map(option => option.textContent)).toEqual(["10:00"]);
    expect(measured.at(-1)).toBe("10:00");
    expect(onSelect).not.toHaveBeenCalled();
  } finally {
    measure.mockRestore();
  }
});

it("scrolls empty endpoints to their last clock without selecting a half-hour shortcut", () => {
  vi.useFakeTimers({toFake: ["Date"]});
  vi.setSystemTime(new Date(2026, 11, 4, 9, 17, 12));
  const measured: string[] = [];
  const measure = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    if (this.matches(".c-range-quick-time [role=option]")) measured.push(this.textContent ?? "");
    return new DOMRect();
  });
  try {
    const onSelect = vi.fn(), onChange = vi.fn();
    const panel = (value: string[]) => <DateRangePicker value={value} showTime disableConfirm={false}
      rangeGrouping="endpoint" defaultPickerValue="2026-12-01 00:00:00" onSelect={onSelect} onChange={onChange} />;
    const view = render(panel([]));
    expect(measured.at(-1)).toBe("09:30");
    view.rerender(panel(["2026-12-02 11:20:00", "2026-12-05 18:45:00"]));
    fireEvent.click(endpointButton("结束时间"));
    expect(measured.at(-1)).toBe("19:00");
    view.rerender(panel([]));
    expect(view.container.querySelector(".c-range-quick-time [aria-selected=true]")).toBeNull();
    expect(onSelect).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", {name: "2026-12-04"}));
    expect(onSelect.mock.lastCall?.[0]?.[1]).toBe("2026-12-04 18:45:00");
    expect(onChange).not.toHaveBeenCalled();
  } finally {
    measure.mockRestore();
    vi.useRealTimers();
  }
});

it("shows the paired clocks at the requested precision and switches views only from the footer button", () => {
  const change = vi.fn(), select = vi.fn();
  const {container} = render(<DateRangePicker showTime disableConfirm={false} timePickerProps={{format: "HH:mm"}}
    value={["2026-10-20 09:30:17", "2026-10-25 18:45:11"]} onSelect={select} onChange={change} />);
  expect(container.querySelector(".c-grouped-date-caption")).toBeNull();
  const toggle = screen.getByRole("button", {name: /^选择时间(?: |$)/});
  expect(toggle.textContent).toBe("09:30 – 18:45");
  expect(toggle.getAttribute("aria-label")).toBe("选择时间 09:30 – 18:45");
  fireEvent.click(toggle.querySelector("svg")!);
  expect(screen.getAllByRole("listbox")).toHaveLength(4);
  expect(screen.queryByRole("listbox", {name: "Seconds"})).toBeNull();
  const endTitle = within(screen.getByRole("group", {name: "结束时间"})).getByRole("button", {name: /结束时间.*18:45/});
  fireEvent.click(endTitle);
  expect(endTitle.getAttribute("aria-pressed")).toBe("true");
  for (const list of screen.getAllByRole("listbox")) {
    expect(list.parentElement?.classList.contains("c-scrollbar-container")).toBe(true);
  }
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
  fireEvent.click(within(screen.getAllByRole("listbox", {name: "Minutes"})[0]).getByRole("option", {name: "32"}));
  expect(endTitle.getAttribute("aria-pressed")).toBe("false");
  expect(within(screen.getByRole("group", {name: "开始时间"})).getByRole("button", {name: /开始时间/}).getAttribute("aria-pressed")).toBe("true");
  expect(select.mock.lastCall?.[0]).toEqual(["2026-10-20 09:32:17", "2026-10-25 18:45:11"]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(within(toggle).getByText("2026-10-20 – 2026-10-25"));
  expect(screen.queryAllByRole("listbox")).toHaveLength(0);
  expect(screen.getByRole("button", {name:/^选择时间(?: |$)/})).toBe(toggle);
});

it("clears the hover preview when switching views and keeps the selected start", () => {
  const select = vi.fn(), change = vi.fn();
  const view = render(<DateRangePicker showTime rangeGrouping="part" disableConfirm={false}
    defaultPickerValue={["2026-10-01 00:00:00", "2026-11-01 00:00:00"]} onSelect={select} onChange={change} />);
  const day = (name: string) => screen.getByRole("button", { name });
  fireEvent.click(day("2026-10-20"));
  const start = select.mock.lastCall?.[0]?.[0];
  expect(start).toMatch(/^2026-10-20/);
  fireEvent.mouseEnter(day("2026-10-25"));
  expect(day("2026-10-24").classList.contains("c-picker-cell-hover-in-range")).toBe(true);

  const toggle = screen.getByRole("button", { name: /^选择时间(?: |$)/ });
  act(() => toggle.focus());
  fireEvent.click(toggle);
  fireEvent.click(toggle);

  expect(document.activeElement).toBe(toggle);
  expect(view.container.querySelector(".c-picker-cell-hover-in-range")).toBeNull();
  expect(select).toHaveBeenCalledTimes(1);
  expect(change).not.toHaveBeenCalled();
  fireEvent.mouseEnter(day("2026-10-23"));
  expect(day("2026-10-22").classList.contains("c-picker-cell-hover-in-range")).toBe(true);
  fireEvent.click(day("2026-10-23"));
  expect(select.mock.lastCall?.[0]).toEqual([start, expect.stringMatching(/^2026-10-23/)]);
  expect(change).not.toHaveBeenCalled();
});

it("labels both range views in English and falls back for legacy locale messages", () => {
  const change = vi.fn();
  const { selectDate: _selectDate, ...datePicker } = cedarEnUS.datePicker;
  const draw = (legacy: boolean) => (
    <ConfigProvider locale={legacy ? { ...cedarEnUS, datePicker: { ...datePicker,
      placeholder: { ...datePicker.placeholder, date: "Back to dates" } } } : cedarEnUS}>
      <DateRangePicker showTime defaultValue={["2026-10-20 09:30:00", "2026-10-25 18:45:00"]} onChange={change} />
    </ConfigProvider>
  );
  const view = render(draw(false));
  const toggle = screen.getByRole("button", { name: "Select time 09:30:00 – 18:45:00" });
  expect(toggle.matches(".c-button--variant-tonal.c-button--status-primary")).toBe(true);
  fireEvent.click(within(toggle).getByText("09:30:00 – 18:45:00"));
  expect(screen.getByRole("button", { name: "Select date 2026-10-20 – 2026-10-25" })).toBe(toggle);
  expect(toggle.textContent).toBe("2026-10-20 – 2026-10-25");
  view.rerender(draw(true));
  expect(screen.getByRole("button", { name: "Back to dates 2026-10-20 – 2026-10-25" })).toBe(toggle);
  fireEvent.click(within(toggle).getByText("2026-10-20 – 2026-10-25"));
  expect(screen.getByRole("button", { name: "Select time 09:30:00 – 18:45:00" })).toBe(toggle);
  expect(change).not.toHaveBeenCalled();
});

it("keeps the default footer clock format independent of the date display format", () => {
  const draw = (timeFormat?: string) => <DateRangePicker showTime format="YYYY-MM-DD HH:mm"
    value={["2026-10-20 09:30:17", "2026-10-25 18:45:28"]}
    timePickerProps={timeFormat ? { format: timeFormat } : undefined} />;
  const view = render(draw());
  const toggle = screen.getByRole("button", { name: "选择时间 09:30:17 – 18:45:28" });
  expect(toggle.textContent).toBe("09:30:17 – 18:45:28");
  view.rerender(draw("HH:mm"));
  expect(screen.getByRole("button", { name: "选择时间 09:30 – 18:45" })).toBe(toggle);
});

it("shows the available range clock in the footer and ignores a missing endpoint", () => {
  const start = "2026-10-20 09:30:17";
  const draw = (rangeGrouping: "part" | "endpoint") => <DateRangePicker showTime rangeGrouping={rangeGrouping}
    timePickerProps={{format: "HH:mm"}} value={[start, null]} />;
  const view = render(draw("part"));
  const toggle = screen.getByRole("button", {name: "选择时间 09:30 – —"});
  expect(toggle.textContent).toBe("09:30 – —");
  fireEvent.click(toggle);
  expect(screen.getByRole("button", {name: "选择日期 2026-10-20 – —"})).toBe(toggle);
  fireEvent.click(toggle);
  view.rerender(draw("endpoint"));
  fireEvent.click(endpointButton("开始时间"));
  expect(endpointButton("开始时间").textContent).toBe("2026-10-20");
  const endpointToggle = screen.getByRole("button", {name: "选择时间 09:30"});
  expect(endpointToggle.textContent).toBe("09:30");
  fireEvent.click(endpointToggle);
  expect(screen.getByRole("button", {name: "选择日期 2026-10-20"}).textContent).toBe("2026-10-20");
  fireEvent.click(endpointButton("结束时间"));
  expect(screen.getByRole("button", {name: "选择日期"})).toBe(endpointToggle);
  fireEvent.click(endpointToggle);
  expect(screen.getByRole("button", {name: "选择时间"}).textContent).toBe("选择时间");
});

it("uses the date format in time headings while displaying 12-hour selectors", () => {
  render(<DateRangePicker showTime timePickerProps={{use12Hours:true}}
    defaultValue={["2026-10-20 09:30:17","2026-10-25 18:45:11"]}/>);
  fireEvent.click(screen.getByRole("button",{name:/^选择时间(?: |$)/}));
  expect(screen.getAllByRole("listbox", {name: "AM/PM"})).toHaveLength(2);
  expect(screen.getByRole("button",{name:/开始时间.*09:30:17/})).toBeTruthy();
  expect(screen.getByRole("button",{name:/结束时间.*18:45:11/})).toBeTruthy();
});

it("keeps the selected clock view while time support is toggled and formats endpoint captions independently", () => {
  const select = vi.fn(), change = vi.fn();
  const panel = (showTime: boolean) => <DateRangePicker showTime={showTime} rangeGrouping="endpoint"
    value={["2026-10-20 09:30:17", "2026-10-25 18:45:11"]} valueFormat="YYYY-MM-DD HH:mm:ss"
    format="YYYY-MM-DD HH:mm" onSelect={select} onChange={change} />;
  const view = render(panel(true));
  const end = endpointButton("结束时间");
  expect(end.querySelector("span")?.textContent).toBe("2026-10-25");
  expect(end.querySelector("small")).toBeNull();
  fireEvent.click(end);
  fireEvent.click(screen.getByRole("button", {name: "选择时间 18:45:11"}));
  expect(screen.getAllByRole("listbox")).toHaveLength(2);
  view.rerender(panel(false));
  expect(end.querySelector("small")).toBeNull();
  expect(view.container.querySelector(".c-panel-date-inner")).toBeTruthy();
  expect(endpointButton("结束日期").getAttribute("aria-pressed")).toBe("true");
  view.rerender(panel(true));
  expect(screen.getAllByRole("listbox")).toHaveLength(2);
  expect(within(screen.getByRole("group", {name: "结束时间"})).queryByRole("button")).toBeNull();
  expect(endpointButton("结束时间").getAttribute("aria-pressed")).toBe("true");
  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});

it.each(["ltr", "rtl"] as const)("navigates between date range time columns with the keyboard in %s", dir => {
  const select = vi.fn();
  const value = ["2026-10-20 09:30:17", "2026-10-25 18:45:11"];
  const panel = (locked: boolean) => <DateRangePicker dir={dir} showTime rangeGrouping="part" disableConfirm={false}
    disabled={locked ? [false, true] : false} value={value} onSelect={select}/>;
  const view = render(panel(false));
  fireEvent.click(screen.getByRole("button", {name: /^选择时间(?: |$)/}));
  const start = within(screen.getByRole("group", {name: "开始时间"}));
  const end = within(screen.getByRole("group", {name: "结束时间"}));
  const startSeconds = within(start.getByRole("listbox", {name: "Seconds"})).getByRole("option", {name: "17"});
  const endHours = within(end.getByRole("listbox", {name: "Hours"})).getByRole("option", {name: "18"});
  const next = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
  startSeconds.focus();
  fireEvent.keyDown(startSeconds.firstElementChild!, {key: next});
  expect(document.activeElement).toBe(endHours);
  expect(end.getByRole("button").getAttribute("aria-pressed")).toBe("true");
  view.rerender(panel(true));
  startSeconds.focus();
  fireEvent.keyDown(startSeconds, {key: next});
  expect(document.activeElement).toBe(startSeconds);
  expect(select).not.toHaveBeenCalled();
});

it("updates the grouped shortcut strip with a hook-based label", () => {
  function Delivery() {
    const [label] = useState("Delivery");
    return <span>{label}</span>;
  }
  const change = vi.fn();
  const value = ["2026-10-20 09:30:17", "2026-10-25 18:45:11"];
  const panel = (label: string | typeof Delivery) => <DateRangePicker showTime disableConfirm={false}
    onChange={change} shortcuts={[{label, value}]}/>;
  const view = render(panel("Office"));
  view.rerender(panel(Delivery));
  const shortcut = screen.getByRole("button", {name: "Delivery"});
  expect(shortcut.closest(".c-grouped-date-feedback")).toBeTruthy();
  fireEvent.click(shortcut);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name: "确定"}));
  expect(change.mock.lastCall?.[0]).toEqual(value);
});

it("applies the single-date Now action with the default confirmation policy", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(new Date(2026, 9, 23, 12));
    const change = vi.fn();
    const select = vi.fn();
    render(<DatePicker defaultValue="2026-10-11" onSelect={select} onChange={change}/>);
    fireEvent.click(screen.getByRole("button", { name: "此刻" }));
    expect(select.mock.lastCall?.[0]).toBe("2026-10-23");
    expect(change.mock.calls.map(([value]) => value)).toEqual(["2026-10-23"]);
  } finally {
    vi.useRealTimers();
  }
});

it("keeps a reversed endpoint time as a draft until a shortcut corrects it and the user confirms", () => {
  const change = vi.fn(), select = vi.fn();
  const {container} = render(<DateRangePicker showTime rangeGrouping="endpoint" disableConfirm={false}
    value={["2026-12-02 23:03:00", "2026-12-03 23:00:00"]} onSelect={select} onChange={change} />);
  fireEvent.click(endpointButton("结束时间"));
  fireEvent.click(within(container.querySelector<HTMLElement>(".c-panel-date")!).getByRole("button", {name: "2026-12-02"}));
  expect(screen.getByRole("alert").textContent).toContain("结束时间不能早于开始时间");
  expect(select.mock.lastCall?.[0]).toEqual(["2026-12-02 23:03:00", "2026-12-02 23:00:00"]);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("option", {name: "23:30"}));
  expect(screen.queryByRole("alert")).toBeNull();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", {name: "确定"}));
  expect(change.mock.calls.map(([value]) => value)).toEqual([["2026-12-02 23:03:00", "2026-12-02 23:30:00"]]);
});

it.each(["picker", "direct field"] as const)("keeps the clock view when the open %s changes range grouping", entry => {
  const change = vi.fn();
  const renderEditor = (rangeGrouping?: "endpoint") => {
    const props = {showTime: true, rangeGrouping, disableConfirm: false,
      defaultValue: ["2026-12-02 09:00:00", "2026-12-05 18:00:00"], onChange: change};
    return entry === "picker" ? <DateRangePicker {...props} /> :
      <DateRange {...props} editMode="direct" open popupContainer={false} />;
  };
  const view = render(renderEditor());
  fireEvent.click(screen.getByRole("button", {name: /^选择时间(?: |$)/}));
  expect(screen.getAllByRole("listbox")).toHaveLength(6);
  view.rerender(renderEditor("endpoint"));
  expect(screen.getAllByRole("listbox")).toHaveLength(3);
  fireEvent.click(endpointButton("结束时间"));
  expect(screen.getAllByRole("listbox")).toHaveLength(3);
  view.rerender(renderEditor());
  expect(screen.getAllByRole("listbox")).toHaveLength(6);
  expect(change).not.toHaveBeenCalled();
});

it("places bottom shortcuts alongside the range clock and keeps side shortcuts outside the footer", () => {
  const shortcuts = [{label: "Delivery window", value: ["2026-10-20 09:00:00", "2026-10-24 18:00:00"]}];
  const panel = (position: "bottom" | "left") => <DateRangePicker showTime shortcuts={shortcuts} shortcutsPosition={position} />;
  const view = render(panel("bottom"));
  const shortcut = () => screen.getByRole("button", {name: "Delivery window"});
  expect(shortcut().closest(".c-grouped-date-feedback")?.parentElement?.classList.contains("c-grouped-date-clock")).toBe(true);
  expect(shortcut().classList.contains("c-button--variant-tonal")).toBe(true);
  expect(shortcut().classList.contains("c-button--size-xs")).toBe(true);
  view.rerender(panel("left"));
  expect(shortcut().closest(".c-grouped-date-clock")).toBeNull();
  expect(shortcut().classList.contains("c-button--variant-text")).toBe(true);
});

it.each(["model", "confirmation"] as const)("honors a synchronous %s change from onSelect before committing", mode => {
  const update = vi.fn(), change = vi.fn(), confirm = vi.fn();
  const initial = "2026-04-10", proposed = "2026-04-11", replacement = "2026-04-12";
  function Owner() {
    const [updated, setUpdated] = useState(false);
    return <DatePicker
      value={updated && mode === "model" ? replacement : initial}
      pickerValue={initial} disableConfirm={!(updated && mode === "confirmation")}
      onValueChange={update} onChange={change} onConfirm={confirm}
      onSelect={() => flushSync(() => setUpdated(true))} />;
  }
  render(<Owner />);
  const date = (name: string) => screen.getByRole("button", { name });
  fireEvent.click(date(proposed));
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(confirm).not.toHaveBeenCalled();
  const active = mode === "model" ? replacement : proposed;
  expect(date(active).getAttribute("aria-pressed")).toBe("true");
  const save = screen.queryByRole("button", { name: "确定" });
  expect(Boolean(save)).toBe(mode === "confirmation");
  if (save) fireEvent.click(save);
  const expected = mode === "confirmation" ? [proposed] : [];
  expect(update.mock.calls.map(([value]) => value)).toEqual(expected);
  expect(change.mock.calls.map(([value]) => value)).toEqual(expected);
  expect(confirm.mock.calls.map(([value]) => value)).toEqual(expected);
});

it("applies consecutive month and year arrows to the current uncontrolled viewport", () => {
  const update = vi.fn(), change = vi.fn(), select = vi.fn();
  render(<DatePicker defaultPickerValue="2024-01-15"
    onPickerValueUpdate={update} onPickerValueChange={change} onSelect={select} />);
  const month = screen.getByRole("button", { name: "下一月" });
  const year = screen.getByRole("button", { name: "下一年" });
  act(() => {
    fireEvent.click(month);
    fireEvent.click(year);
  });
  expect(update.mock.calls.map(([value]) => value)).toEqual(["2024-02-01", "2025-02-01"]);
  expect(change.mock.calls.map(([value]) => value)).toEqual(["2024-02-01", "2025-02-01"]);
  expect(screen.getByRole("button", { name: "2025-02-01" })).toBeTruthy();
  expect(select).not.toHaveBeenCalled();
});

it("preserves a canceled calendar navigation and skips disabled days in RTL", () => {
  const select = vi.fn(), navigate = vi.fn();
  let canceled = true;
  render(<div dir="rtl" onKeyDownCapture={event => {
    if (canceled) event.preventDefault();
  }}>
    <DatePicker value="2026-12-09" pickerValue="2026-12-09" dayStartOfWeek={1}
      disabledDate={date => date.getDate() === 10} onSelect={select} onPickerValueChange={navigate} />
  </div>);
  const start = screen.getByRole("button", {name:"2026-12-09"});
  const next = screen.getByRole("button", {name:"2026-12-11"});
  start.focus();
  fireEvent.keyDown(start, {key:"ArrowLeft"});
  expect(document.activeElement).toBe(start);
  canceled = false;
  fireEvent.keyDown(start, {key:"ArrowLeft"});
  expect(document.activeElement).toBe(next);
  expect(select).not.toHaveBeenCalled();
  expect(navigate).not.toHaveBeenCalled();
});


it.each(["dismiss", "fieldset"] as const)("ignores stale date range footer and endpoint actions after %s", async reason => {
  const onOpenChange = vi.fn(), onSelect = vi.fn(), onChange = vi.fn();
  const field = <fieldset><DateRange editMode="click" open rangeGrouping="endpoint" showTime
    value={["2026-12-02 09:45:17", "2026-12-03 18:20:22"]} {...{onOpenChange, onSelect, onChange}} /></fieldset>;
  const view = render(field);
  const group = view.container.querySelector("fieldset")!;
  const dialog = within(screen.getByRole("dialog"));
  const initial = "选择时间 09:45:17";
  const toggle = dialog.getByRole("button", {name:initial});
  const end = endpointButton("结束时间");
  expect(end.getAttribute("aria-pressed")).toBe("false");
  expect(group.contains(toggle)).toBe(false);

  await act(async () => {
    if (reason === "dismiss") fireEvent.keyDown(toggle, {key:"Escape"});
    else group.disabled = true;
    fireEvent.click(end);
    fireEvent.click(toggle);
    if (reason === "fieldset") group.disabled = false;
  });
  expect(onOpenChange.mock.calls).toEqual(reason === "dismiss" ? [[false]] : []);
  expect(dialog.getByRole("button", {name:initial})).toBe(toggle);
  expect(end.getAttribute("aria-pressed")).toBe("false");
  expect(onSelect).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();

  fireEvent.click(end);
  expect(end.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(toggle);
  expect(dialog.getAllByRole("listbox").length).toBeGreaterThan(0);
  expect(onSelect).not.toHaveBeenCalled();
  expect(onChange).not.toHaveBeenCalled();
});
