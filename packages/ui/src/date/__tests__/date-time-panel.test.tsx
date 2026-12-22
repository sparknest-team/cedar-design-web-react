import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DatePanel } from "../DatePanel";
import { DatePicker } from "../index";
import { DateRange, DateRangePicker } from "../../date-range";
afterEach(cleanup);

function openTime(index = 0, root: ParentNode = document) {
  const inputs = root.querySelectorAll<HTMLInputElement>(".c-picker-datetime-input--time");
  const input = inputs[index]!;
  if (input.getAttribute("aria-expanded") !== "true") {
    fireEvent.click(input);
  }
  return input;
}
function option(label: string, name: string, index = 0) {
  openTime(index);
  return within(
    screen.getAllByRole("listbox", { name: label })[index]!,
  ).getByRole("option", { name });
}
function outerConfirmButton() {
  return screen.getAllByRole("button", { name: "确定" }).at(-1)!;
}

it("applies the default clock on the first date selection and preserves the selected clock on later dates", () => {
  const select = vi.fn(), change = vi.fn();
  render(<DatePicker showTime disableConfirm={false} defaultPickerValue="2026-04-10 00:00:00"
    timePickerProps={{ format: "hh:mm A", defaultValue: "01:20 PM" }}
    onSelect={select} onChange={change} />);

  expect(select).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "2026-04-11" }));
  expect(select.mock.lastCall?.[0]).toBe("2026-04-11 13:20:00");
  fireEvent.click(option("Minutes", "30"));
  fireEvent.click(screen.getByRole("button", { name: "2026-04-12" }));
  expect(select.mock.lastCall?.[0]).toBe("2026-04-12 13:30:00");
  fireEvent.click(outerConfirmButton());
  expect(change.mock.lastCall?.[0]).toBe("2026-04-12 13:30:00");
});

it("uses the configured clock for the units left untouched when editing an empty time column", () => {
  const select = vi.fn();
  render(<DatePicker showTime disableConfirm={false} defaultPickerValue="2026-04-10 00:00:00"
    timePickerProps={{ defaultValue: "13:20:17" }} onSelect={select} />);

  expect(option("Hours", "13").getAttribute("aria-selected")).toBe("true");
  expect(option("Seconds", "17").getAttribute("aria-selected")).toBe("true");
  fireEvent.click(option("Minutes", "30"));
  expect(select.mock.lastCall?.[0]).toMatch(/13:30:17$/);
});

it.each(["endpoint", "part"] as const)("seeds each missing endpoint independently in %s mode", rangeGrouping => {
  const select = vi.fn(), change = vi.fn();
  render(<DateRangePicker showTime rangeGrouping={rangeGrouping} disableConfirm={false}
    defaultPickerValue="2026-04-10 00:00:00"
    timePickerProps={{ defaultValue: ["09:15:23", "17:35:44"] as const }}
    onSelect={select} onChange={change} />);

  expect(select).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "2026-04-11" }));
  expect(select.mock.lastCall?.[0]?.[0]).toBe("2026-04-11 09:15:23");
  if (rangeGrouping === "endpoint") fireEvent.click(screen.getByRole("button", { name: "—" }));
  fireEvent.click(screen.getByRole("button", { name: "2026-04-15" }));
  const expected = ["2026-04-11 09:15:23", "2026-04-15 17:35:44"];
  expect(select.mock.lastCall?.[0]).toEqual(expected);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(outerConfirmButton());
  expect(change.mock.lastCall?.[0]).toEqual(expected);
});

it("honors the time format on DatePicker independently of the date and model formats", () => {
  const select = vi.fn();
  render(<DatePicker showTime format="YYYY-MM-DD HH:mm:ss" valueFormat="YYYY-MM-DD HH:mm:ss"
    defaultValue="2026-04-10 13:10:25" timePickerProps={{ format: "[Seconds] hh:mm A" }} onSelect={select} />);

  openTime(0);
  expect(screen.queryByRole("listbox", { name: "Seconds" })).toBeNull();
  expect(option("Hours", "01").getAttribute("aria-selected")).toBe("true");
  expect(option("AM/PM", "pm").getAttribute("aria-selected")).toBe("true");
  fireEvent.click(option("Minutes", "20"));
  expect(select.mock.lastCall?.[0]).toBe("2026-04-10 13:20:25");
});

it("uses the nested format for DateRangePicker top time inputs and time columns", () => {
  const change = vi.fn();
  render(<DateRangePicker showTime rangeGrouping="part" disableConfirm={false}
    format="YYYY-MM-DD HH:mm" valueFormat="YYYY-MM-DD HH:mm:ss"
    defaultValue={["2026-04-10 09:30:17", "2026-04-11 18:45:11"]}
    timePickerProps={{ format: "HH:mm:ss" }} onChange={change} />);

  const inputs = document.querySelectorAll<HTMLInputElement>(".c-picker-datetime-input--time");
  expect(inputs[0]!.value).toBe("09:30:17");
  expect(inputs[1]!.value).toBe("18:45:11");
  openTime(0);
  openTime(1);
  expect(option("Seconds", "11", 1).getAttribute("aria-selected")).toBe("true");
  fireEvent.click(option("Seconds", "28", 1));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(outerConfirmButton());
  expect(change.mock.lastCall?.[0]).toEqual(["2026-04-10 09:30:17", "2026-04-11 18:45:28"]);
});

it("preserves wall time across the spring offset change, rejects the missing hour, and submits minute precision", () => {
  const select = vi.fn(),
    change = vi.fn();
  render(
    <DatePanel
      showTime
      timeZone="America/Los_Angeles"
      valueFormat="timestamp"
      format="YYYY-MM-DD HH:mm"
      defaultValue={Date.parse("2026-03-07T18:30:00Z")}
      disableConfirm={false}
      onSelect={select}
      onChange={change}
      actions={({ confirm }) => <button onClick={confirm}>apply</button>}
    />,
  );
  fireEvent.click(screen.getByRole("button", { name: "2026-03-08" }));
  expect(select.mock.calls[0]?.[0]).toBe(Date.parse("2026-03-08T17:30:00Z"));
  expect(option("Hours", "02").getAttribute("aria-disabled")).toBe("true");
  fireEvent.click(option("Hours", "02"));
  expect(select).toHaveBeenCalledTimes(1);
  expect(screen.queryByRole("listbox", { name: "Seconds" })).toBeNull();
  fireEvent.click(option("Minutes", "45"));
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("apply"));
  expect(change.mock.calls[0]?.[0]).toBe(Date.parse("2026-03-08T17:45:00Z"));
});

it("changes only the civil date when the selected Date includes milliseconds", () => {
  const select = vi.fn();
  render(<DatePicker showTime valueFormat="Date" timeZone="America/Los_Angeles"
    defaultValue={new Date("2026-03-07T18:30:12.345Z")} onSelect={select} />);

  fireEvent.click(screen.getByRole("button", { name: "2026-03-08" }));

  expect(select.mock.lastCall?.[0]).toEqual(new Date("2026-03-08T17:30:12.345Z"));
});

it("keeps milliseconds on both endpoints and does not switch the occurrence of a repeated hour", () => {
  const start = Date.parse("2026-11-01T06:30:12.345Z");
  const end = Date.parse("2026-11-04T09:00:00.678Z");
  const select = vi.fn(), change = vi.fn();
  const view = render(<DateRangePicker showTime valueFormat="timestamp" timeZone="America/New_York"
    rangeGrouping="endpoint" defaultValue={[start, end]} disabled={[false, true]}
    disableConfirm={false} onSelect={select} onChange={change}
    actions={({ confirm }) => <button onClick={confirm}>Apply range</button>} />);

  fireEvent.click(view.container.querySelector('[data-temporal-cell][aria-label="2026-11-01"]')!);
  expect(select.mock.lastCall?.[0] ?? [start, end]).toEqual([start, end]);

  fireEvent.click(screen.getByRole("button", { name: "2026-11-02" }));
  const expected = [Date.parse("2026-11-02T06:30:12.345Z"), end];
  expect(select.mock.lastCall?.[0]).toEqual(expected);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Apply range" }));
  expect(change.mock.lastCall?.[0]).toEqual(expected);
});

it("uses 24-hour values for 12-hour constraints and skips hidden minutes during keyboard editing", () => {
  const onChange = vi.fn();
  render(
    <DatePanel
      showTime
      defaultValue="2026-04-10 13:10:00"
      timePickerProps={{
        use12Hours: true,
        hideDisabledOptions: true,
        step: { minute: 10, second: 15 },
      }}
      disabledTime={() => ({
        disabledMinutes: (hour) => (hour === 13 ? [20] : []),
      })}
      onChange={onChange}
    />,
  );
  openTime(0);
  const minutes = screen.getByRole("listbox", { name: "Minutes" });
  expect(within(minutes).queryByRole("option", { name: "20" })).toBeNull();
  option("Minutes", "10").focus();
  fireEvent.keyDown(document.activeElement!, { key: "ArrowDown" });
  expect(document.activeElement).toBe(option("Minutes", "30"));
  fireEvent.keyDown(document.activeElement!, { key: "Enter" });
  expect(onChange.mock.calls[0]?.[0]).toBe("2026-04-10 13:30:00");
  fireEvent.keyDown(document.activeElement!, { key: "ArrowRight" });
  expect(document.activeElement).toBe(option("Seconds", "00"));
  fireEvent.click(option("AM/PM", "am"));
  expect(onChange.mock.calls[1]?.[0]).toBe("2026-04-10 01:30:00");
});

it("retains a partially available hour until a legal minute completes it", () => {
  const onChange = vi.fn();
  render(
    <DatePanel
      showTime
      min="2026-05-12 09:30:00"
      defaultValue="2026-05-12 10:00:00"
      timePickerProps={{ step: { minute: 15 } }}
      onChange={onChange}
    />,
  );
  fireEvent.click(option("Hours", "09"));
  expect(option("Hours", "09").getAttribute("aria-selected")).toBe("true");
  expect(onChange).not.toHaveBeenCalled();
  expect(option("Minutes", "15").getAttribute("aria-disabled")).toBe("true");
  fireEvent.click(option("Minutes", "30"));
  expect(onChange.mock.calls[0]?.[0]).toBe("2026-05-12 09:30:00");
});

it("edits only the unlocked range clock and preserves the opposite instant", () => {
  const onChange = vi.fn();
  render(
    <DatePanel
      range
      showTime
      disabled={[true, false]}
      defaultValue={["2026-05-01 09:15:00", "2026-05-04 16:30:00"]}
      onChange={onChange}
    />,
  );
  const timeInputs = document.querySelectorAll<HTMLInputElement>(".c-picker-datetime-input--time");
  expect(timeInputs[0]!.disabled).toBe(true);
  expect(timeInputs[1]!.disabled).toBe(false);
  fireEvent.click(timeInputs[0]!);
  expect(screen.queryByRole("listbox", { name: "Hours" })).toBeNull();
  fireEvent.click(timeInputs[1]!);
  const minutesBox = screen.getByRole("listbox", { name: "Minutes" });
  fireEvent.click(within(minutesBox).getByRole("option", { name: "45" }));
  expect(onChange.mock.calls[0]?.[0]).toEqual([
    "2026-05-01 09:15:00",
    "2026-05-04 16:45:00",
  ]);
});

it("moves across columns inside a shadow host without consuming boundary or IME keys", () => {
  const host = document.createElement("section");
  const shadow = host.attachShadow({ mode: "open" });
  const mount = document.createElement("div");
  shadow.append(mount);
  document.body.append(host);
  const change = vi.fn();
  const view = render(<DatePanel showTime defaultValue="2026-04-10 13:10:00" onChange={change}/>, { container: mount, baseElement: mount });
  try {
    openTime(0, mount);
    const [first, second] = view.getAllByRole("listbox");
    const selected = (box: HTMLElement) => box.querySelector<HTMLElement>('[role=option][aria-selected=true]')!;
    const from = selected(first!), to = selected(second!);
    host.dir = "rtl";
    from.focus();
    expect(fireEvent.keyDown(from, { key: "ArrowRight" })).toBe(true);
    expect(fireEvent.keyDown(from, { key: "ArrowLeft", keyCode: 229 })).toBe(true);
    expect(shadow.activeElement).toBe(from);
    expect(fireEvent.keyDown(from, { key: "ArrowLeft" })).toBe(false);
    expect(shadow.activeElement).toBe(to);
    host.dir = "ltr";
    fireEvent.keyDown(to, { key: "ArrowLeft" });
    expect(shadow.activeElement).toBe(from);
    expect(change).not.toHaveBeenCalled();
  } finally {
    view.unmount();
    host.remove();
  }
});

it("moves focus to the first available minute when the selected minute is disabled", () => {
  const change = vi.fn();
  render(<DatePanel showTime defaultValue="2026-04-10 13:10:00"
    timePickerProps={{ step: { minute: 10 } }}
    disabledTime={() => ({ disabledMinutes: () => [0, 10] })} onChange={change} />);
  const hours = option("Hours", "13");
  hours.focus();
  fireEvent.keyDown(hours, { key: "ArrowRight" });
  expect(document.activeElement).toBe(option("Minutes", "20"));
  expect(change).not.toHaveBeenCalled();
});

it("aligns the selected hour when hidden options change its position", () => {
  const offsetTop = vi.spyOn(HTMLElement.prototype, "offsetTop", "get").mockImplementation(function (this: HTMLElement) {
    return Array.from(this.parentElement?.children ?? []).indexOf(this) * 24;
  });
  const timePickerProps = { hideDisabledOptions: true };
  const panel = (hiddenHours: number[]) => (
    <DatePicker
      showTime
      value="2026-04-10 13:10:00"
      timePickerProps={timePickerProps}
      disabledTime={() => ({ disabledHours: () => hiddenHours })}
    />
  );
  try {
    const { rerender } = render(panel([]));
    openTime(0);
    const hours = screen.getByRole("listbox", { name: "Hours" });
    const minutesColumn = screen.getByRole("listbox", { name: "Minutes" }).parentElement!;
    expect(hours.parentElement!.scrollTop).toBe(13 * 24);
    minutesColumn.scrollTop = 7 * 24;

    rerender(panel([0, 1, 2]));

    expect(option("Hours", "13").getAttribute("aria-selected")).toBe("true");
    expect(hours.parentElement!.scrollTop).toBe(10 * 24);
    expect(minutesColumn.scrollTop).toBe(7 * 24);
  } finally {
    offsetTop.mockRestore();
  }
});

it("navigates from the current minute when a date rule disables it", () => {
  const select = vi.fn();
  const panel = (disabled: number[]) => <DatePicker showTime value="2026-04-10 13:30:00"
    timePickerProps={{ step: { minute: 15 } }} disabledTime={() => ({ disabledMinutes: () => disabled })}
    onSelect={select} />;
  const view = render(panel([]));
  const current = option("Minutes", "30");
  current.focus();
  view.rerender(panel([15, 30]));
  expect(document.activeElement).toBe(current);
  fireEvent.keyDown(current, { key: "ArrowUp" });
  expect(document.activeElement).toBe(option("Minutes", "00"));
  current.focus();
  fireEvent.keyDown(current, { key: "ArrowDown" });
  expect(document.activeElement).toBe(option("Minutes", "45"));
  expect(select).not.toHaveBeenCalled();
});

it.each([false, true])("keeps the latest hour and checks dependent minutes before rendering (disabled=%s)", blocked => {
  const select = vi.fn(), change = vi.fn();
  render(<DatePicker showTime defaultValue="2026-04-10 18:00:00" disableConfirm={false}
    disabledTime={() => ({ disabledMinutes: hour => blocked && hour === 19 ? [30] : [] })}
    onSelect={select} onChange={change} />);
  openTime(0);
  const save = outerConfirmButton();
  act(() => {
    fireEvent.click(option("Hours", "19"));
    fireEvent.click(option("Minutes", "30"));
    fireEvent.click(save);
  });
  expect(select.mock.calls.map(([value]) => value)).toEqual(blocked
    ? ["2026-04-10 19:00:00"] : ["2026-04-10 19:00:00", "2026-04-10 19:30:00"]);
  expect(change.mock.calls.map(([value]) => value)).toEqual([blocked
    ? "2026-04-10 19:00:00" : "2026-04-10 19:30:00"]);
});

it("completes a draft when the first time unit alone falls outside the date bounds", () => {
  const select = vi.fn();
  render(<DatePicker showTime defaultValue="2026-04-10 19:00:00"
    min="2026-04-10 18:45:00" onSelect={select} />);
  openTime(0);
  act(() => {
    fireEvent.click(option("Hours", "18"));
    fireEvent.click(option("Minutes", "45"));
  });
  expect(select.mock.calls.map(([value]) => value)).toEqual(["2026-04-10 18:45:00"]);
});

it("preserves both date range endpoints when changing both time panels before rendering", () => {
  const change = vi.fn();
  render(<DateRangePicker showTime rangeGrouping="part" disableConfirm={false}
    defaultValue={["2026-04-10 09:00:00", "2026-04-12 18:00:00"]} onChange={change} />);
  openTime(0);
  openTime(1);
  const save = outerConfirmButton();
  act(() => {
    fireEvent.click(option("Hours", "10"));
    fireEvent.click(option("Hours", "19", 1));
    fireEvent.click(option("Minutes", "30", 1));
    fireEvent.click(save);
  });
  expect(change.mock.calls.map(([value]) => value)).toEqual([["2026-04-10 10:00:00", "2026-04-12 19:30:00"]]);
});

it("lets a nested time selection commit the newest draft in immediate mode", () => {
  const change = vi.fn();
  render(<DatePicker showTime defaultValue="2026-04-10 18:00:00" disableConfirm
    onSelect={value => { if (value === "2026-04-10 19:00:00") fireEvent.click(option("Minutes", "30")); }}
    onChange={change} />);
  fireEvent.click(option("Hours", "19"));
  expect(change.mock.calls.map(([value]) => value)).toEqual(["2026-04-10 19:30:00"]);
});

it("uses the new AM or PM period when an hour follows it before rendering", () => {
  const select = vi.fn();
  render(<DatePicker showTime defaultValue="2026-04-10 19:10:00"
    timePickerProps={{ use12Hours: true }} onSelect={select} />);
  openTime(0);
  act(() => {
    fireEvent.click(option("AM/PM", "am"));
    fireEvent.click(option("Hours", "08"));
  });
  expect(select.mock.calls.map(([value]) => value)).toEqual([
    "2026-04-10 07:10:00", "2026-04-10 08:10:00",
  ]);
});

it("closes the nested time popover on the first confirm click without leaving the time input focused and commits manual date/time edits on blur", () => {
  const change = vi.fn();
  render(
    <DateRangePicker
      showTime
      rangeGrouping="endpoint"
      disableConfirm={false}
      defaultValue={["2026-12-08 12:09:06", "2026-12-17 23:16:11"]}
      onChange={change}
    />,
  );
  const dateInput = document.querySelector<HTMLInputElement>(".c-picker-datetime-input--date")!;
  const timeInput = document.querySelector<HTMLInputElement>(".c-picker-datetime-input--time")!;

  timeInput.focus();
  fireEvent.click(timeInput);
  expect(document.querySelector(".c-picker-datetime-popover")).toBeTruthy();

  fireEvent.change(timeInput, { target: { value: "14:5:9" } });
  const innerConfirm = within(document.querySelector<HTMLElement>(".c-picker-datetime-popover")!).getByRole("button", {
    name: "确定",
  });
  fireEvent.click(innerConfirm);

  expect(document.querySelector(".c-picker-datetime-popover")).toBeNull();
  expect(document.activeElement).not.toBe(timeInput);
  expect(timeInput.value).toBe("14:05:09");

  dateInput.focus();
  fireEvent.change(dateInput, { target: { value: "2026-12-10" } });
  const outerSave = outerConfirmButton();
  fireEvent.mouseDown(outerSave);
  fireEvent.click(outerSave);

  expect(change.mock.lastCall?.[0]).toEqual(["2026-12-10 14:05:09", "2026-12-17 23:16:11"]);
});

it("allows focusing datetime inputs and commits manual edits on outside mousedown inside a floating DateRange popup", () => {
  const change = vi.fn();
  render(
    <DateRange
      editMode="direct"
      defaultOpen
      showTime
      rangeGrouping="endpoint"
      defaultValue={["2026-12-08 12:09:06", "2026-12-17 23:16:11"]}
      onChange={change}
    />,
  );
  const dialogEl = screen.getByRole("dialog");
  const dateInput = dialogEl.querySelector<HTMLInputElement>(".c-picker-datetime-input--date")!;
  const timeInput = dialogEl.querySelector<HTMLInputElement>(".c-picker-datetime-input--time")!;

  const downOnTime = new MouseEvent("mousedown", { bubbles: true, cancelable: true });
  timeInput.dispatchEvent(downOnTime);
  expect(downOnTime.defaultPrevented).toBe(false);
  timeInput.focus();
  fireEvent.click(timeInput);
  expect(dialogEl.querySelector(".c-picker-datetime-popover")).toBeTruthy();

  const innerConfirm = within(dialogEl.querySelector<HTMLElement>(".c-picker-datetime-popover")!).getByRole("button", {
    name: "确定",
  });
  fireEvent.mouseDown(innerConfirm);
  fireEvent.click(innerConfirm);
  expect(dialogEl.querySelector(".c-picker-datetime-popover")).toBeNull();
  expect(document.activeElement).not.toBe(timeInput);

  const downOnDate = new MouseEvent("mousedown", { bubbles: true, cancelable: true });
  dateInput.dispatchEvent(downOnDate);
  expect(downOnDate.defaultPrevented).toBe(false);
  dateInput.focus();
  fireEvent.change(dateInput, { target: { value: "2026-12-10" } });

  const outerSave = within(dialogEl).getByRole("button", { name: "确定" });
  fireEvent.mouseDown(outerSave);
  fireEvent.click(outerSave);
  expect(change.mock.lastCall?.[0]).toEqual(["2026-12-10 12:09:06", "2026-12-17 23:16:11"]);
});
