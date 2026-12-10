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
it("uses localized long month names, skips a disabled month vertically, and emits the chosen month", () => {
  const onChange = vi.fn();
  render(
    <ConfigProvider locale={enUS}>
      <DatePanel
        type="month"
        defaultValue="2026-02"
        abbreviation={false}
        disabledDate={(date) => date.getMonth() === 4}
        onChange={onChange}
      />
    </ConfigProvider>,
  );
  const feb = screen.getByRole("button", { name: "February" });
  expect(feb.getAttribute("aria-pressed")).toBe("true");
  fireEvent.keyDown(feb, { key: "ArrowDown" });
  const aug = screen.getByRole("button", { name: "August" });
  expect(document.activeElement).toBe(aug);
  fireEvent.click(aug);
  expect(onChange.mock.calls[0]?.[0]).toBe("2026-08");
});
it("navigates decades independently and selects a boundary year", () => {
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
  fireEvent.click(screen.getByRole("button", { name: "Next years" }));
  expect(screen.getByText("2030-2040")).toBeTruthy();
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "2040" }));
  expect(onChange.mock.calls[0]?.[0]).toBe("2040");
  expect(onPickerValueChange).toHaveBeenCalled();
});
it("keeps quarter model months distinct from the displayed quarter and sorts cross-year ranges", () => {
  const onChange = vi.fn();
  render(
    <DatePanel
      type="quarter"
      range
      defaultPickerValue={["2025-01", "2025-04"]}
      onChange={onChange}
    />,
  );
  const panels = document.querySelectorAll<HTMLElement>(".c-panel-quarter");
  expect(within(panels[1]!).getByText("2026")).toBeTruthy();
  fireEvent.click(within(panels[1]!).getByRole("button", { name: "Q2" }));
  fireEvent.click(within(panels[0]!).getByRole("button", { name: "Q4" }));
  expect(onChange.mock.calls[0]?.[0]).toEqual(["2025-10", "2026-04"]);
  expect(onChange.mock.calls[0]?.[2]).toEqual(["2025-Q4", "2026-Q2"]);
});
it("selects a Monday-start week across a year boundary, retaining individual date labels and week numbers", () => {
  const onChange = vi.fn();
  render(
    <DatePanel
      type="week"
      dayStartOfWeek={1}
      defaultPickerValue="2026-01-10"
      onChange={onChange}
    />,
  );
  expect(document.querySelectorAll(".c-picker-cell-week").length).toBe(6);
  fireEvent.click(screen.getByRole("button", { name: "2026-01-01" }));
  expect(onChange.mock.calls[0]?.[0]).toBe("2025-12-29");
  expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(7);
});

it.each([undefined, "part", "endpoint"] as const)("preserves the quarter range viewport for %s grouping", grouping => {
  const onChange = vi.fn(), onSelect = vi.fn();
  const { container } = render(<ConfigProvider locale={enUS}>
    <DateRangePicker type="quarter" rangeGrouping={grouping} defaultValue={["2026-01", "2026-07"]}
      disableConfirm={false} onChange={onChange} onSelect={onSelect}/>
  </ConfigProvider>);
  const headers = () => Array.from(container.querySelectorAll(".c-picker-header-title"), node => node.textContent);
  const endpoint = grouping === "endpoint";
  const switches = container.querySelectorAll<HTMLButtonElement>(".c-range-grouping-summary button");
  expect(switches).toHaveLength(endpoint ? 2 : 0);
  expect(headers()).toEqual(endpoint ? ["2026"] : ["2026", "2027"]);
  fireEvent.click(screen.getByRole("button", { name: "Next year" }));
  if (endpoint) fireEvent.click(switches[1]!);
  expect(headers()).toEqual(endpoint ? ["2027"] : ["2027", "2028"]);
  const firstPanel = within(container.querySelector<HTMLElement>(".c-panel-quarter")!);
  fireEvent.click(firstPanel.getByRole("button", { name: "Q1" }));
  if (!endpoint) fireEvent.click(firstPanel.getByRole("button", { name: "Q3" }));
  expect(onSelect.mock.lastCall?.[0]).toEqual(endpoint ? ["2026-01", "2027-01"] : ["2027-01", "2027-07"]);
  expect(onChange).not.toHaveBeenCalled();
});

it("browses decades locally, then chooses a year and month before selecting a day", () => {
  const change = vi.fn(), select = vi.fn(), navigate = vi.fn();
  render(<ConfigProvider locale={enUS}><DatePanel defaultPickerValue="2026-12-01"
    disabledDate={date => date.getDate() === 1} onPickerValueChange={navigate} onSelect={select} onChange={change} /></ConfigProvider>);
  const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  click("2026");
  click("Next years");
  expect(navigate).not.toHaveBeenCalled();
  click("2032");
  expect(navigate.mock.lastCall?.[0]).toBe("2032-12-01");
  click("Feb");
  expect(navigate.mock.lastCall?.[0]).toBe("2032-02-01");
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
  click("2032-02-29");
  expect(change.mock.lastCall?.[0]).toBe("2032-02-29");
});

it("requests adjacent range months around the chosen header and waits for the controlled echo", () => {
  const change = vi.fn(), select = vi.fn(), navigate = vi.fn();
  const panel = (value: string[]) => <ConfigProvider locale={enUS}><DateRangePicker pickerValue={value}
    onPickerValueChange={navigate} onSelect={select} onChange={change} /></ConfigProvider>;
  const view = render(panel(["2026-01-01", "2026-10-01"]));
  fireEvent.click(screen.getByRole("button", {name:"10"}));
  fireEvent.click(screen.getByRole("button", {name:"Jul"}));
  expect(navigate.mock.lastCall?.[0]).toEqual(["2026-06-01", "2026-07-01"]);
  expect(screen.getByRole("button", {name:"10"})).toBeTruthy();
  view.rerender(panel(navigate.mock.lastCall![0]));
  expect(screen.getByRole("button", {name:"07"})).toBeTruthy();
  expect(change).not.toHaveBeenCalled();
  expect(select).not.toHaveBeenCalled();
});

it("clamps a header jump to month end and preserves the wall clock across DST", () => {
  const navigate = vi.fn(), change = vi.fn();
  render(<ConfigProvider locale={enUS}><DatePanel defaultPickerValue="2026-01-31 09:15:00"
    timeZone="America/New_York" showTime onPickerValueChange={navigate} onChange={change} /></ConfigProvider>);
  fireEvent.click(screen.getByRole("button", {name:"01"}));
  fireEvent.click(screen.getByRole("button", {name:"Apr"}));
  expect(navigate.mock.lastCall?.[0]).toBe("2026-04-30 09:15:00");
  expect(change).not.toHaveBeenCalled();
});
