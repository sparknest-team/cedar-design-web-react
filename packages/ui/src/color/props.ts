import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import { fieldVariantProp } from "../field-decorator/props";
import type { ColorPickerProps, ColorPickerVariant } from "../color-picker";
import { colorPickerProps, colorPickerVariants } from "../color-picker";
import { componentSizes, semanticStatuses, type SemanticStatus } from "../_utils/constant";
import type { ChoicePresentationProps } from "../checkbox/ChoicePresentation";
export const colorVariants = colorPickerVariants;
export type ColorVariant = ColorPickerVariant;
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
  size: { type: String, default: undefined, validator: (value: string) => componentSizes.some(size => size === value) },
  variant: { ...fieldVariantProp, default: undefined },
  status: { type: String, validator: (value: SemanticStatus) => semanticStatuses.includes(value) },
  error: { type: Boolean, default: undefined },
  showText: Boolean, showPreset: Boolean, showHistory: Boolean, historyColors: Array, presetColors: Array,
  disabled: { type: Boolean, default: undefined }, readOnly: { type: Boolean, default: undefined },
  disabledAlpha: colorPickerProps.disabledAlpha, colorPickerProps: { type: Object, default: () => ({}) },
  readPretty: { type: Boolean, default: undefined }, renderRead: Function, emptyText: String, emptyValues: Array,
  emptyValue: { default: undefined }, clearable: Boolean, editMode: fieldEditModeProp, open: { type: Boolean, default: undefined },
  defaultOpen: Boolean, beforeCommit: Function, popupContainer: popupContainerProp,
} as const;
