import type { TimeRangePickerProps } from "../time/TimePicker";
import type { TimeRangeProps } from "../time/TimeField";
export {TimeRange,TimeRange as default,TimeRange as _TimeRangeComponent} from "../time/TimeField";
export type {TimeRangeProps,TimeInstance as TimeRangeInstance,TimeRangeModelValue} from "../time/TimeField";
export {TimeRangePicker,TimeRangePicker as _TimeRangePickerComponent} from "../time/TimePicker";
export type {TimeRangePickerProps} from "../time/TimePicker";
export {timeRangeProps,timeRangePickerProps} from "../time/props";

export type TimeRangePickerInstance = HTMLDivElement;
export type TimeRangeReadSlotProps = Parameters<NonNullable<TimeRangeProps["renderRead"]>>[0];
export type TimeRangeActionsSlotProps = Parameters<NonNullable<TimeRangeProps["renderActions"]>>[0];
export type { TimeInstance as TimeRangeExpose } from "../time/TimeField";

export type TimeRangeEmits = Pick<TimeRangeProps,
  "onValueChange" | "onChange" | "onSelect" | "onClear" | "onClick" | "onFocus" | "onBlur" | "onOpenChange"
>;
export type TimeRangeSlots = Pick<TimeRangeProps,
  "prefix" | "suffix" | "renderSelected" | "renderSuffixIcon" | "renderClearIcon" |
  "renderRead" | "renderExtra" | "renderActions" | "renderSeparator" | "children"
>;
export type TimeRangePickerEmits = Pick<TimeRangePickerProps, "onSelect" | "onValueChange" | "onChange" | "onConfirm">;
export type TimeRangePickerSlots = Pick<TimeRangePickerProps, "renderActions" | "renderExtra">;
