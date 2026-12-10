import dayjs, { type Dayjs } from "dayjs";
import type { DateValue } from "../../date-value";

export function newArray<T>(length: number) {
  return [...Array<T>(length)];
}

export function normalizeRangeValue(value: (DateValue | undefined)[] | DateValue | undefined) {
  return value === undefined || Array.isArray(value) ? value : [value, undefined];
}

export function isCompleteRangeValue(value: (Dayjs | undefined)[] | undefined): value is [Dayjs, Dayjs] {
  return value !== undefined && dayjs.isDayjs(value[0]) && dayjs.isDayjs(value[1]);
}

export function isValidRangeValue(value: (Dayjs | undefined)[] | undefined): value is undefined | [] | [Dayjs, Dayjs] {
  return value === undefined || value.length === 0 || isCompleteRangeValue(value);
}

export function mergeValueWithTime(defaultValue: Dayjs, dateValue = defaultValue, timeValue = defaultValue) {
  return timeValue.set("year", dateValue.year()).set("month", dateValue.month()).set("date", dateValue.date());
}
