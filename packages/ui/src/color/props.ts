import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type { ColorPickerProps } from "../color-picker";
import { colorPickerProps } from "../color-picker";
import { componentSizes } from "../_utils/constant";
import type { ChoicePresentationProps } from "../checkbox/ChoicePresentation";
export type ColorValue = string | null | undefined;
type FieldOptions = ChoicePresentationProps<ColorValue>;
export interface ColorProps extends Omit<ColorPickerProps, keyof FieldOptions | "hideTrigger" | "triggerProps" | "value" | "onValueChange" | "onChange">, FieldOptions {
  value?: ColorValue;
  readOnly?: boolean;
  onValueChange?: (value: ColorValue) => void;
  onChange?: (value: ColorValue) => void;
  colorPickerProps?: Partial<ColorPickerProps>;
}
export const colorProps = {
  value: String, defaultValue: String, format: String,
  size: { type: String, default: "md", validator: (value: string) => componentSizes.some(size => size === value) },
  showText: Boolean, showPreset: Boolean, showHistory: Boolean, historyColors: Array, presetColors: Array,
  disabled: { type: Boolean, default: undefined }, readOnly: { type: Boolean, default: undefined },
  disabledAlpha: colorPickerProps.disabledAlpha, colorPickerProps: { type: Object, default: () => ({}) },
  readPretty: { type: Boolean, default: undefined }, renderRead: Function, emptyText: String, emptyValues: Array,
  emptyValue: { default: undefined }, clearable: Boolean, editMode: fieldEditModeProp, open: { type: Boolean, default: undefined },
  defaultOpen: Boolean, beforeCommit: Function, popupContainer: popupContainerProp,
} as const;
