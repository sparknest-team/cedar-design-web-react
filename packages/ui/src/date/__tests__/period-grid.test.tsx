import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DateRangePicker } from "../../date-range";
import { DatePanel } from "../DatePanel";
import { ConfigProvider } from "../../config-provider";
import enUS from "../../locale/lang/en-us";
afterEach(cleanup);

it("uses localized long month names in scroll columns, skips a disabled month vertically, and emits the chosen month", () => {
  const onChange = vi.fn();
  render(
    <ConfigProvider locale={enUS}>
      <DatePanel
        type="month"
        defaultValue="2026-04"
        abbreviation={false}
        disabledDate={(date) => date.getMonth() === 4}
        onChange={onChange}
      />
    </ConfigProvider>,
  );
  const months = screen.getByRole("listbox", { name: "Months" });
  const apr = within(months).getByRole("option", { name: "April" });
  expect(apr.getAttribute("aria-selected")).toBe("true");
  apr.focus();
  fireEvent.keyDown(apr, { key: "ArrowDown" });
  const jun = within(months).getByRole("option", { name: "June" });
  expect(document.activeElement).toBe(jun);
  fireEvent.click(jun);
  expect(onChange.mock.calls[0]?.[0]).toBe("2026-06");
});

it("renders 1901-2100 year scroll column and selects a year directly", () => {
  const onChange = vi.fn(),
    onPickerValueChange = vi.fn();
  render(
    <ConfigProvider locale={enUS}>
      <DatePanel
        type="year"
        defaultPickerValue="2024"
        onChange={onChange}
        onPickerValueChange={onPickerValueChange}
      />
    </ConfigProvider>,
  );
  const years = screen.getByRole("listbox", { name: "Years" });
  expect(within(years).getByRole("option", { name: "1901" })).toBeTruthy();
  expect(within(years).getByRole("option", { name: "2100" })).toBeTruthy();
  fireEvent.click(within(years).getByRole("option", { name: "2040" }));
  expect(onChange.mock.calls[0]?.[0]).toBe("2040");
  expect(onPickerValueChange).toHaveBeenCalled();
});

it("keeps quarter model months distinct from the displayed quarter across start and end scroll columns", () => {
  const onChange = vi.fn();
  render(
    <DatePanel
      type="quarter"
      range
      defaultPickerValue={["2025-01", "2026-01"]}
      onChange={onChange}
    />,
  );
  const panels = document.querySelectorAll<HTMLElement>(".c-panel-quarter");
  expect(panels).toHaveLength(2);
  fireEvent.click(within(panels[0]!).getByRole("option", { name: "Q4" }));
  fireEvent.click(within(panels[1]!).getByRole("option", { name: "Q2" }));
  expect(onChange.mock.calls[0]?.[0]).toEqual(["2025-10", "2026-04"]);
  expect(onChange.mock.calls[0]?.[2]).toEqual(["2025-Q4", "2026-Q2"]);
});

it("selects a Monday-start week across a year boundary using a clean 7-column row without week-number cells", () => {
  const onChange = vi.fn();
  render(
    <DatePanel
      type="week"
      dayStartOfWeek={1}
      defaultPickerValue="2026-01-10"
      onChange={onChange}
    />,
  );
  expect(document.querySelectorAll(".c-picker-cell-week")).toHaveLength(0);
  fireEvent.click(screen.getByRole("button", { name: "2026-01-01" }));
  expect(onChange.mock.calls[0]?.[0]).toBe("2025-12-29");
  expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(7);
});

it.each([undefined, "part", "endpoint"] as const)("edits quarter ranges with scroll columns for %s grouping", grouping => {
  const onChange = vi.fn(), onSelect = vi.fn();
  const { container } = render(<ConfigProvider locale={enUS}>
    <DateRangePicker type="quarter" rangeGrouping={grouping} defaultValue={["2026-01", "2026-07"]}
      disableConfirm={false} onChange={onChange} onSelect={onSelect}/>
  </ConfigProvider>);
  const endpoint = grouping === "endpoint";
  const switches = container.querySelectorAll<HTMLButtonElement>(".c-range-grouping-summary button");
  expect(switches).toHaveLength(endpoint ? 2 : 0);
  const panels = container.querySelectorAll<HTMLElement>(".c-panel-quarter");
  expect(panels).toHaveLength(endpoint ? 1 : 2);
  expect(container.querySelectorAll(".c-panel-quarter .c-timepicker-column.c-scrollbar")).toHaveLength(endpoint ? 2 : 4);
  if (endpoint) {
    fireEvent.click(switches[1]!);
    fireEvent.click(within(panels[0]!).getByRole("option", { name: "2027" }));
    fireEvent.click(within(panels[0]!).getByRole("option", { name: "Q1" }));
  } else {
    fireEvent.click(within(panels[0]!).getByRole("option", { name: "2027" }));
    fireEvent.click(within(panels[1]!).getByRole("option", { name: "2027" }));
    fireEvent.click(within(panels[0]!).getByRole("option", { name: "Q1" }));
    fireEvent.click(within(panels[1]!).getByRole("option", { name: "Q3" }));
  }
  expect(onSelect.mock.lastCall?.[0]).toEqual(endpoint ? ["2026-01", "2027-01"] : ["2027-01", "2027-07"]);
  expect(onChange).not.toHaveBeenCalled();
});

it("opens the floating year-month popover from the header button and navigates before selecting a day", () => {
  const change = vi.fn(), select = vi.fn(), navigate = vi.fn();
  render(<ConfigProvider locale={enUS}><DatePanel defaultPickerValue="2026-12-01"
    disabledDate={date => date.getDate() === 1} onPickerValueChange={navigate} onSelect={select} onChange={change} /></ConfigProvider>);
  fireEvent.click(screen.getByRole("button", { name: "Dec 2026" }));
  const years = screen.getByRole("listbox", { name: "Years" });
  const months = screen.getByRole("listbox", { name: "Months" });
  fireEvent.click(within(years).getByRole("option", { name: "2032" }));
  expect(navigate.mock.lastCall?.[0]).toBe("2032-12-01");
  fireEvent.click(within(months).getByRole("option", { name: "Feb" }));
  expect(navigate.mock.lastCall?.[0]).toBe("2032-02-01");
  fireEvent.keyDown(months, { key: "Escape" });
  expect(screen.queryByRole("listbox", { name: "Years" })).toBeNull();
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "2032-02-29" }));
  expect(change.mock.lastCall?.[0]).toBe("2032-02-29");
});

it("requests adjacent range months around the chosen header month and waits for the controlled echo", () => {
  const change = vi.fn(), select = vi.fn(), navigate = vi.fn();
  const panel = (value: string[]) => <ConfigProvider locale={enUS}><DateRangePicker pickerValue={value}
    onPickerValueChange={navigate} onSelect={select} onChange={change} /></ConfigProvider>;
  const view = render(panel(["2026-01-01", "2026-10-01"]));
  fireEvent.click(screen.getByRole("button", { name: "Oct 2026" }));
  fireEvent.click(within(screen.getByRole("listbox", { name: "Months" })).getByRole("option", { name: "Jul" }));
  expect(navigate.mock.lastCall?.[0]).toEqual(["2026-06-01", "2026-07-01"]);
  expect(screen.getByRole("button", { name: "Oct 2026" })).toBeTruthy();
  view.rerender(panel(navigate.mock.lastCall![0]));
  expect(screen.getByRole("button", { name: "Jul 2026" })).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
});

it("clamps a header jump to month end and preserves the wall clock across DST", () => {
  const navigate = vi.fn(), change = vi.fn();
  render(<ConfigProvider locale={enUS}><DatePanel defaultPickerValue="2026-01-31 09:15:00"
    timeZone="America/New_York" showTime onPickerValueChange={navigate} onChange={change} /></ConfigProvider>);
  fireEvent.click(screen.getByRole("button", { name: "Jan 2026" }));
  fireEvent.click(within(screen.getByRole("listbox", { name: "Months" })).getByRole("option", { name: "Apr" }));
  expect(navigate.mock.lastCall?.[0]).toBe("2026-04-30 09:15:00");
  expect(change).not.toHaveBeenCalled();
});
