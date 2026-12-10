import type { Dayjs } from "dayjs";
import type { DatePoint } from "./time-zone";
import type { DateFormatMode } from "./date-format";

export function calendarPeriodStart(
  point: DatePoint,
  type?: DateFormatMode,
  weekStart = 0,
) {
  if (type === "week")
    return point.subtract((point.day() - weekStart + 7) % 7, "day");
  return type === "year" || type === "month" || type === "quarter"
    ? point.startOf(type)
    : point;
}
export function calendarGridLayout(
  month: Dayjs,
  type: DateFormatMode | undefined,
  weekStart: number,
) {
  const year = month.startOf("year");
  if (type === "year") {
    const decade = year.subtract(year.year() % 10, "year");
    return {
      name: "year",
      title: decade.year() + "-" + (decade.year() + 10),
      rows: 4,
      columns: 3,
      moves: [-120, 0, 120],
      cell: (i: number) => decade.add(i - 1, "year"),
      inView: (i: number) => i > 0 && i < 11,
    };
  }
  if (type === "month" || type === "quarter") {
    const quarter = type === "quarter";
    return {
      name: type,
      title: year.format("YYYY"),
      rows: quarter ? 1 : 4,
      columns: quarter ? 4 : 3,
      moves: [-12, 0, 12],
      cell: (i: number) => year.add(i * (quarter ? 3 : 1), "month"),
      inView: () => true,
    };
  }
  const start = month.subtract((month.day() - weekStart + 7) % 7, "day");
  const cell = (i: number) => start.add(i, "day");
  return {
    name: type === "week" ? "week" : "date",
    title: month.format("YYYY-MM"),
    rows: 6,
    columns: 7,
    moves: [-12, -1, 0, 1, 12],
    cell,
    inView: (i: number) => cell(i).month() === month.month(),
  };
}
