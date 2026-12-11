import { datePickerProps, dateProps } from "../date/props";
import type { DateRangePickerProps } from "../date/DatePicker";
import type { DateRangeProps } from "../date/DateField";

const rangeOptions = {
  value: Array,
  defaultValue: Array,
  rangeGrouping: { type: String, default: "part" },
  exchangeTime: { type: Boolean, default: undefined },
} as const;

export const dateRangePickerProps = {
  ...datePickerProps,
  ...rangeOptions,
  disabled: { type: [Boolean, Array], default: false },
} as const satisfies Partial<Record<keyof DateRangePickerProps, unknown>>;

const { datePickerProps: singlePickerOptions, ...fieldProps } = dateProps;
export const dateRangeProps = {
  ...dateRangePickerProps,
  ...fieldProps,
  ...rangeOptions,
  dateRangePickerProps: singlePickerOptions,
  disabled: { type: [Boolean, Array], default: undefined },
  placeholder: [String, Array],
  separator: { type: String, default: " ~ " },
} as const satisfies Partial<Record<keyof DateRangeProps, unknown>>;
