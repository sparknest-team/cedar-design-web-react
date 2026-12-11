import type { HTMLAttributes } from "react";
import type { TriggerProps } from "../trigger";
import type { DatePickerProps, DateRangePickerProps } from "./DatePicker";

const fieldOwned = [
  'modelValue',
  'value',
  'defaultValue',
  'open',
  'defaultOpen',
  'disabled',
  'readonly',
  'type',
  'mode',
  'presentation',
  'editMode',
  'format',
  'valueFormat',
  'timeZone',
  'showTime',
  'dateFields',
  'timeFields',
  'min',
  'max',
  'disabledDate',
  'disabledTime',
  'multiple',
  'range',
  'rangeGrouping',
  'disableConfirm',
  'showConfirmBtn',
] as const
const reserved = new Set<string>(fieldOwned)
const presentationKey = (key: string) => key.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
type FieldOwned = typeof fieldOwned[number] | `on${string}`;
type PanelAttributes = Exclude<Extract<keyof DatePickerProps, keyof HTMLAttributes<HTMLDivElement>>, FieldOwned>;

export type DatePickerOptions = Pick<DatePickerProps,
  "dayStartOfWeek" | "showCurrent" | "showNowButton" | "abbreviation" | "shortcuts" | "shortcutsPosition" |
  "emptyValue" | "previewShortcut" | "pickerValue" | "defaultPickerValue" | "timePickerProps" | "dateRender" |
  "actions" | "renderExtra" | PanelAttributes> & Partial<Record<FieldOwned, never>>;

export type DateRangePickerOptions = Omit<DatePickerOptions, "showNowButton">
  & Pick<DateRangePickerProps, "exchangeTime"> & { showNowButton?: never };

/** Nested objects configure presentation, never the field's model, rules or event owner. */
export function datePresentationOptions(options?: object, range = false) {
  return Object.fromEntries(
    Object.entries(options ?? {}).filter(([key]) => {
      const name = presentationKey(key)
      return !reserved.has(name) && !(range && name === "showNowButton") && !/^on[A-Z]|^onUpdate:/.test(name)
    }),
  )
}

const popupOwned = [
  "trigger", "reference", "renderReference", "children", "content", "closeOnClickReference",
  "preventFocus", "popupOffset", "unmountOnClose", "readUncontrolledOpen", "getReferenceSemantics", "fitPopupHeight",
] as const;
const popupReserved = new Set<string>(popupOwned);
type PopupOwned = FieldOwned | typeof popupOwned[number];

export type DatePopupOptions = Omit<TriggerProps, PopupOwned> & Partial<Record<PopupOwned, never>>;

export function datePopupPresentationOptions(options?: TriggerProps): DatePopupOptions {
  return Object.fromEntries(Object.entries(datePresentationOptions(options)).filter(([key]) =>
    !popupReserved.has(presentationKey(key)),
  ));
}
