import dayjs, { type Dayjs } from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat.js";
import { clockSeconds, isOvernight } from "../../../_utils/picker-data";
import { isClockDisabled, type TimeDisabledRules } from "../../time-rules";

export { scrollTo } from "../../scroll-column";
export { getTimeFormatColumns as getColumnsFromFormat } from "../../time-format";

dayjs.extend(customParseFormat);

export function getFormattedValue(time: Dayjs, format: string): string;
export function getFormattedValue(time: Dayjs | undefined, format: string): string | undefined;
export function getFormattedValue(
  time: (Dayjs | undefined)[] | undefined, format: string,
): (string | undefined)[] | undefined;
export function getFormattedValue(time: Dayjs | (Dayjs | undefined)[] | undefined, format: string) {
  return Array.isArray(time) ? time.map(value => value?.format(format)) : time?.format(format);
}

export function isValidRangeValue(value: unknown): value is undefined | Dayjs[] {
  return value === undefined || Array.isArray(value) &&
    (value.length === 0 || value.length === 2 && dayjs.isDayjs(value[0]) && dayjs.isDayjs(value[1]));
}

export function isTimeRangeNextDay(start?: Dayjs, end?: Dayjs) {
  return dayjs.isDayjs(start) && dayjs.isDayjs(end) && isOvernight(
    clockSeconds(start.hour(), start.minute(), start.second()),
    clockSeconds(end.hour(), end.minute(), end.second()),
  );
}

export function isValidInputValue(time: string, format: string) {
  return typeof time === "string" && time !== "" && dayjs(time, format).format(format) === time;
}

export function isDisabledTime(value: Dayjs | undefined, rules: TimeDisabledRules) {
  if (!value) return false;
  return isClockDisabled({ hour: value.hour(), minute: value.minute(), second: value.second() }, {
    hours: rules.disabledHours, minutes: rules.disabledMinutes, seconds: rules.disabledSeconds,
  });
}
