import type { TimePickerProps } from "./TimePicker";
import type { TimeProps } from "./TimeField";
export {Time,Time as default,Time as _TimeComponent} from "./TimeField";
export type {TimeProps,TimeInstance,TimeModelValue} from "./TimeField";
export {TimePicker,TimePicker as _TimePickerComponent} from "./TimePicker";
export type {TimePickerProps} from "./TimePicker";
export {timeProps,timePickerProps} from "./props";
export type {TimeValue} from "./time-value";
export type {TimeStep,TimeDisabledRules} from "./time-rules";

export type TimePickerInstance = HTMLDivElement;
export type TimeReadSlotProps = Parameters<NonNullable<TimeProps["renderRead"]>>[0];
export type TimeActionsSlotProps = Parameters<NonNullable<TimeProps["renderActions"]>>[0];
export type { TimeInstance as TimeExpose } from "./TimeField";
export type TimeSuffixIconSlotProps = Parameters<NonNullable<TimeProps["renderSuffixIcon"]>>[0];
export type { TimePanelPresentationProps, TimeWheelPresentationProps, TimePopupPresentationProps } from "./presentation-props";

export type TimeEmits = Pick<TimeProps,
  "onValueChange" | "onChange" | "onSelect" | "onClear" | "onClick" | "onFocus" | "onBlur" | "onOpenChange"
>;
export type TimeSlots = Pick<TimeProps,
  "prefix" | "suffix" | "renderSelected" | "renderSuffixIcon" | "renderClearIcon" |
  "renderRead" | "renderExtra" | "renderActions" | "children"
>;
export type TimePickerEmits<Mode extends "time" | "time-range" = "time"> = Pick<Extract<TimePickerProps, { type?: Mode }>, "onSelect" | "onValueChange" | "onChange" | "onConfirm">;
export type TimePickerSlots<Mode extends "time" | "time-range" = "time"> = Pick<Extract<TimePickerProps, { type?: Mode }>, "renderActions" | "renderExtra">;
