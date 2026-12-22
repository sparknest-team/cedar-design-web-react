import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DateRangePicker } from "../index";
import { parseDateValue } from "../../date/date-value";

afterEach(cleanup);

it("keeps a cached civil time stable after the system zone changes", () => {
  const options = { timeZone: "America/New_York", valueFormat: "YYYY-MM-DD HH:mm:ss" };
  const text = "2027-11-07 01:30:00";
  const expected = Date.parse("2027-11-07T05:30:00Z");
  try {
    vi.stubEnv("TZ", "UTC");
    expect(parseDateValue(text, options)?.valueOf()).toBe(expected);
    vi.stubEnv("TZ", "America/New_York");
    expect(parseDateValue(text, options)?.valueOf()).toBe(expected);
  } finally {
    vi.unstubAllEnvs();
  }
});

const initial = [Date.parse("2026-11-01T06:30:00.123Z"), Date.parse("2026-11-01T07:30:00.456Z")];
const common = {
  showTime: true, valueFormat: "timestamp", rangeGrouping: "endpoint",
  disableConfirm: false, showNowButton: false,
} as const;

it.each(["timestamp", "Date"] as const)("confirms unchanged %s instants after changing the display zone", valueFormat => {
  const onValueChange = vi.fn();
  const onConfirm = vi.fn();
  const value = valueFormat === "Date" ? initial.map(instant => new Date(instant)) : initial;
  const picker = (timeZone: string) => (
    <DateRangePicker {...common} value={value} valueFormat={valueFormat} timeZone={timeZone} onValueChange={onValueChange} onConfirm={onConfirm} />
  );
  const view = render(picker("America/New_York"));
  view.rerender(picker("Asia/Shanghai"));
  fireEvent.click(view.getByRole("button", { name: "确定" }));
  expect(onValueChange).not.toHaveBeenCalled();
  expect(onConfirm.mock.calls.map(([value, dates]) => [value, dates.map((date: Date) => date.getTime())]))
    .toEqual([[value, initial]]);
});

it("preserves a locked second-fold instant and both endpoints' milliseconds when editing the end date", () => {
  const onSelect = vi.fn();
  const onValueChange = vi.fn();
  const picker = (timeZone: string) => (
    <DateRangePicker {...common} value={initial} timeZone={timeZone} disabled={[true, false]}
      onSelect={onSelect} onValueChange={onValueChange} />
  );
  const view = render(picker("America/New_York"));
  fireEvent.click(view.getByRole("button", { name: "2026-11-02" }));
  const expected = [initial[0], Date.parse("2026-11-02T07:30:00.456Z")];
  expect(onSelect.mock.calls.map(([value]) => value)).toEqual([expected]);
  expect(onValueChange).not.toHaveBeenCalled();
  view.rerender(picker("Asia/Shanghai"));
  expect(onValueChange).not.toHaveBeenCalled();
  fireEvent.click(view.getByRole("button", { name: "确定" }));
  expect(onValueChange.mock.calls.map(([value]) => value)).toEqual([expected]);
});

it("keeps 02:30 selectable on Lord Howe after the half-hour DST gap", () => {
  const start = Date.parse("2026-10-03T14:45:00.123Z");
  const end = Date.parse("2026-10-03T16:00:00Z");
  const onSelect = vi.fn();
  const onValueChange = vi.fn();
  const view = render(<DateRangePicker {...common} defaultValue={[start, end]}
    timeZone="Australia/Lord_Howe" disabled={[true, false]} onSelect={onSelect} onValueChange={onValueChange} />);
  fireEvent.click(view.container.querySelector(".c-picker-datetime-input--time")!);
  const hoursBox = view.getByRole("listbox", { name: "Hours" });
  const unavailable = within(hoursBox).getByRole("option", { name: "02" });
  expect(unavailable.getAttribute("aria-disabled")).toBe("false");
  fireEvent.click(unavailable);
  const minutesBox = view.getByRole("listbox", { name: "Minutes" });
  const blockedMin = within(minutesBox).getByRole("option", { name: "00" });
  expect(blockedMin.getAttribute("aria-disabled")).toBe("true");
  fireEvent.click(blockedMin);
  expect(onSelect).not.toHaveBeenCalled();
  fireEvent.click(within(minutesBox).getByRole("option", { name: "30" }));
  const expected = [start, Date.parse("2026-10-03T15:30:00Z")];
  expect(onSelect.mock.calls.map(([value]) => value)).toEqual([expected]);
  expect(onValueChange).not.toHaveBeenCalled();
  fireEvent.click(view.getAllByRole("button", { name: "确定" }).at(-1)!);
  expect(onValueChange.mock.calls.map(([value]) => value)).toEqual([expected]);
});

it.each([
  ["timestamp", "explicit zone"], ["Date", "explicit zone"],
  ["timestamp", "local zone"], ["Date", "local zone"],
] as const)("edits a %s in the repeated hour with the %s when the earlier occurrence is out of bounds", (valueFormat, mode) => {
  vi.stubEnv("TZ", "America/New_York");
  try {
    const start = Date.parse("2026-11-01T06:45:00.123Z");
    const end = Date.parse("2026-11-01T07:30:00.456Z");
    const asModel = (instant: number) => valueFormat === "Date" ? new Date(instant) : instant;
    const onSelect = vi.fn(), onValueChange = vi.fn();
    const view = render(<DateRangePicker {...common} valueFormat={valueFormat} defaultValue={[asModel(start), asModel(end)]}
      min={Date.parse("2026-11-01T06:10:00Z")} timeZone={mode === "explicit zone" ? "America/New_York" : undefined}
      disabled={[false, true]} onSelect={onSelect} onValueChange={onValueChange} />);
    fireEvent.click(view.container.querySelector(".c-picker-datetime-input--time")!);
    const minutesBox = view.getByRole("listbox", { name: "Minutes" });
    const option = within(minutesBox).getByRole("option", { name: "30" });
    expect(option.getAttribute("aria-disabled")).not.toBe("true");
    fireEvent.click(option);

    const expected = [asModel(Date.parse("2026-11-01T06:30:00Z")), asModel(end)];
    expect(onSelect.mock.calls.map(([value]) => value)).toEqual([expected]);
    expect(onValueChange).not.toHaveBeenCalled();
    fireEvent.click(view.getAllByRole("button", { name: "确定" }).at(-1)!);
    expect(onValueChange.mock.calls.map(([value]) => value)).toEqual([expected]);
  } finally {
    cleanup();
    vi.unstubAllEnvs();
  }
});
