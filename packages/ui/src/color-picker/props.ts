import { componentSizeProp } from "../_utils/component-size-prop";
import { fieldVariantProp, fieldVariants } from "../field-decorator/props";
import type { HTMLAttributes, ReactElement, Ref } from "react";
import { semanticStatuses, type ComponentSize, type SemanticStatus } from "../_utils/constant";
import type { TriggerProps } from "../trigger";
import { colors } from "./colors";

export const colorPickerVariants = fieldVariants;
export type ColorPickerVariant = (typeof colorPickerVariants)[number];

export type RGB = ReturnType<typeof import("../_utils/color").hsvToRgb>;
export type HSV = ReturnType<typeof import("../_utils/color").rgbToHsv>;
export interface Color {
  hsv: HSV;
  rgb: RGB;
  hex: string;
}
export interface ColorPickerTriggerSlotProps {
  describedBy?: string;
}
export type ColorPickerTriggerScope = ColorPickerTriggerSlotProps;
export interface ColorPickerSlots {
  default?: (scope: ColorPickerTriggerSlotProps) => ReactElement<HTMLAttributes<HTMLElement>>;
}
export type ColorPickerInstance = HTMLDivElement | HTMLButtonElement;
export interface ColorPickerProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "children" | "defaultValue"> {
  value?: string;
  defaultValue?: string;
  format?: "hex" | "rgb";
  size?: ComponentSize;
  variant?: ColorPickerVariant;
  status?: SemanticStatus;
  error?: boolean;
  showText?: boolean;
  showHistory?: boolean;
  showPreset?: boolean;
  disabled?: boolean;
  disabledAlpha?: boolean;
  hideTrigger?: boolean;
  historyColors?: readonly string[];
  presetColors?: readonly string[];
  triggerProps?: Omit<TriggerProps, "children" | "content">;
  children?: ReactElement<HTMLAttributes<HTMLElement>> | ColorPickerSlots["default"];
  onValueChange?: (value: string) => void;
  onChange?: (value: string) => void;
  onOpenChange?: (open: boolean, value: string) => void;
  ref?: Ref<ColorPickerInstance>;
}
export const colorPickerProps = {
  value: String, defaultValue: String, format: String, size: { ...componentSizeProp, default: undefined },
  variant: { ...fieldVariantProp, default: undefined },
  status: { type: String, validator: (value: SemanticStatus) => semanticStatuses.includes(value) },
  error: { type: Boolean, default: undefined },
  showText: Boolean, showHistory: Boolean, showPreset: Boolean, disabled: Boolean,
  disabledAlpha: Boolean, hideTrigger: { type: Boolean, default: true }, triggerProps: Object,
  historyColors: Array, presetColors: { type: Array, default: () => [...colors] },
} as const;
