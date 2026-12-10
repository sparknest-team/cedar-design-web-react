"use client";
import { dateRangePickerProps } from "../date-range/props";
import { datePickerProps } from "./props";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, type Ref, type ComponentProps, type HTMLAttributes } from "react";
import { DatePanel } from "./DatePanel";
import type { DateSelection } from "./use-date-selection";
type PanelInputs = Omit<
  ComponentProps<typeof DatePanel>,
  symbol | "children" | "range" | "emptyValue" | "rootProps" | "rootRef"
>;
type RootAttributes = Omit<
  HTMLAttributes<HTMLDivElement>,
  keyof PanelInputs | "defaultValue" | "children"
>;
type PickerInputs = PanelInputs &
  RootAttributes & { emptyValue?: DateSelection | (() => DateSelection) };
export type DatePickerProps = Omit<PickerInputs, "rangeGrouping">;
export type DateRangePickerProps = Omit<
  PickerInputs,
  "multiple"
>;
const optionKeys = new Set<string>([
  "value",
  "defaultValue",
  "type",
  "showTime",
  "format",
  "valueFormat",
  "timeZone",
  "min",
  "max",
  "disabledDate",
  "disabledTime",
  "dayStartOfWeek",
  "abbreviation",
  "timePickerProps",
  "exchangeTime",
  "rangeGrouping",
  "multiple",
  "readonly",
  "disabled",
  "emptyValue",
  "disableConfirm",
  "showNowButton",
  "pickerValue",
  "defaultPickerValue",
  "previewShortcut",
  "onSelect",
  "onChange",
  "onValueChange",
  "onConfirm",
  "onPickerValueUpdate",
  "onPickerValueChange",
  "onSelectShortcut",
  "shortcuts",
  "shortcutsPosition",
  "actions",
  "renderExtra",
  "showCurrent",
  "dateRender",
] satisfies (keyof PickerInputs)[]);
export function splitDateProps(props: PickerInputs) {
  const rootProps: Record<string, unknown> = {},
    panelProps: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props))
    (optionKeys.has(key) ? panelProps : rootProps)[key] = value;
  return {
    rootProps: rootProps as RootAttributes,
    panelProps: panelProps as PanelInputs,
  };
}
function picker(props: PickerInputs, range: boolean, rootRef?: Ref<HTMLDivElement>) {
  const { rootProps, panelProps } = splitDateProps(props);
  const hasEmpty = Object.hasOwn(props, "emptyValue");
  return (
    <DatePanel
      {...panelProps}
      range={range}
      rootProps={rootProps} rootRef={rootRef}
      emptyValue={hasEmpty ? () => typeof props.emptyValue === "function" ? props.emptyValue() : props.emptyValue : undefined}
    />
  );
}
const PickerControl = forwardRef<HTMLDivElement, DatePickerProps>((props, ref) => picker(props, false, ref));
export const DatePicker = withPropsDefaults<DatePickerProps, HTMLDivElement>(PickerControl, datePickerProps);
const RangePickerControl = forwardRef<HTMLDivElement, DateRangePickerProps>((props, ref) => picker(props, true, ref));
export const DateRangePicker = withPropsDefaults<DateRangePickerProps, HTMLDivElement>(RangePickerControl, dateRangePickerProps);
