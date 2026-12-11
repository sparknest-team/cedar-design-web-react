import { cleanup, render } from "@testing-library/react";
import dayjs from "dayjs";
import { afterEach, expect, it } from "vitest";
import { CalendarMonth } from "../CalendarMonth";

afterEach(cleanup);
const value = dayjs("2024-02-29");
const base = {value, page: value, cellProps: (time: typeof value, current: boolean) => ({
  role: "button", "aria-label": time.format("YYYY-MM-DD"), tabIndex: current && time.isSame(value, "day") ? 0 : -1,
})};

it("recomputes the six calendar weeks and column headings when the week origin changes", () => {
  const view = render(<CalendarMonth {...base}/>);
  const dates = () => view.getAllByRole("button");
  expect(dates()).toHaveLength(42);
  expect(dates()[0].getAttribute("aria-label")).toBe("2024-01-28");
  expect(view.container.querySelectorAll(".c-calendar-cell-in-view")).toHaveLength(29);
  view.rerender(<CalendarMonth {...base} dayStartOfWeek={1} isWeek/>);
  expect(dates()[0].getAttribute("aria-label")).toBe("2024-01-29");
  expect(dates()[41].getAttribute("aria-label")).toBe("2024-03-10");
  expect(view.container.querySelectorAll(".c-calendar-week-list-item")).toHaveLength(8);
  expect(view.container.querySelectorAll(".c-calendar-cell-week")).toHaveLength(6);
  expect(view.container.querySelectorAll(".c-calendar-cell-selected-week")).toHaveLength(1);
});

it("passes civil dates to custom cells across the year boundary and keeps one current focus target", () => {
  const date = dayjs("2023-12-31");
  const view = render(<CalendarMonth {...base} value={date} page={date} panel
    cellProps={time => ({tabIndex: time.isSame(date, "day") ? 0 : -1})}
    renderCell={({year, month, date}) => <span>{year}/{month}/{date}</span>}/>);
  expect(view.getByText("2024/1/1")).toBeTruthy();
  expect(view.container.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
  expect(view.container.querySelector(".c-calendar-cell-selected")?.textContent).toContain("2023/12/31");
  expect(view.container.querySelector(".c-calendar-date-circle")).toBeNull();
});
