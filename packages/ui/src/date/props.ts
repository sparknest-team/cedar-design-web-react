import { openTriggerTargetProp } from "../_components/picker-field/open-trigger";
import { fieldDecoratorProps, fieldLoadingProps } from "../field-decorator/props";
import { inputProps } from "../input/props";
import { triggerProps } from "../trigger/props";
import type { DateProps } from "./DateField";
import type { DatePickerProps } from "./DatePicker";
import type { DateShortcut } from "./use-date-panel-tools";

const dateValue = [String, Number, Date] as const;
const rules = {
  renderExtra: Function, dateRender: Function, actions: Function,
  type: { type: String, default: "date", validator: (mode: string) => ["date", "year", "quarter", "month", "week"].includes(mode) },
  timeZone: String,
  showTime: Boolean,
  format: [String, Function],
  valueFormat: String,
  min: dateValue,
  max: dateValue,
  disabledDate: Function,
  disabledTime: Function,
} as const;

const valueProps = {
  value: dateValue,
  defaultValue: dateValue,
  emptyValue: { type: [String, Number, Boolean, Object, Array, Function], default: undefined },
} as const;

export const datePickerProps = {
  ...rules,
  ...valueProps,
  disableConfirm: { type: Boolean, default: true },
  shortcuts: { type: Array, default: (): DateShortcut[] => [] },
  shortcutsPosition: { type: String, default: "bottom" },
  previewShortcut: { type: Boolean, default: true },
  pickerValue: [String, Number, Date, Array],
  defaultPickerValue: [String, Number, Date, Array],
  showCurrent: { type: Boolean, default: true },
  showNowButton: { type: Boolean, default: true },
  abbreviation: { type: Boolean, default: true },
  readonly: Boolean,
  disabled: Boolean,
  dayStartOfWeek: { type: Number, default: 0, validator: (day: number) => Number.isInteger(day) && day >= 0 && day <= 6 },
  timePickerProps: { type: Object },
} as const satisfies Partial<Record<keyof DatePickerProps, unknown>>;

export const dateProps = {
  ...fieldLoadingProps,
  ...datePickerProps,
  openTriggerTarget: openTriggerTargetProp,
  editMode: inputProps.editMode,
  readPretty: inputProps.readPretty,
  emptyValues: inputProps.emptyValues,
  emptyText: inputProps.emptyText,
  beforeCommit: Function,
  open: { type: Boolean, default: undefined },
  defaultOpen: Boolean,
  disableConfirm: Boolean,
  popupContainer: triggerProps.popupContainer,
  popupProps: { type: Object, default: () => ({}) },
  datePickerProps: { type: Object, default: () => ({}) },
  timePickerProps: { ...datePickerProps.timePickerProps, default: () => ({}) },
  inputEditable: { type: Boolean, default: true },
  disabled: inputProps.disabled,
  readonly: inputProps.readOnly,
  readOnly: inputProps.readOnly,
  error: inputProps.error,
  clearable: { type: Boolean, default: true },
  placeholder: String,
  separator: { type: String, default: ", " },
  size: fieldDecoratorProps.size,
  variant: fieldDecoratorProps.variant,
  hint: fieldDecoratorProps.hint,
  line: fieldDecoratorProps.line,
  textColor: String,
  focusColor: String,
  blurColor: String,
} as const satisfies Partial<Record<keyof DateProps, unknown>>;
