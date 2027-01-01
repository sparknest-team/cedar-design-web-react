"use client";
import { forwardRef, useContext, useId, type Ref } from "react";
import { useConfig } from "../config-provider/context";
import { useI18n } from "../locale/runtime";
import { colorPickerDefault } from "../locale/defaults/color-picker";
import { FormFieldContext, useFormErrorDescription, useFormField } from "../form/context";
import { InputGroupContext } from "../input/context";
import { Trigger } from "../trigger";
import { useColorValue } from "./use-color-value";
import { ColorPanel } from "./ColorPanel";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { colorPickerProps, type ColorPickerInstance, type ColorPickerProps } from "./props";

const PickerControl = forwardRef<ColorPickerInstance, ColorPickerProps>(function PickerControl({ value, defaultValue, format, onChange, onOpenChange, disabled,
  disabledAlpha, showHistory, showPreset, presetColors, historyColors, hideTrigger = true, triggerProps,
  size, variant, status, showText, children, className, id, ...attrs }, ref) {
  const group = useContext(InputGroupContext);
  const { settings, controlId } = useFormField(id);
  const { describe } = useFormErrorDescription();
  const actionId = useId();
  const prefix = (useConfig().prefixCls ?? "c") + "-color-picker";
  const { colorPicker: labels } = useI18n(colorPickerDefault).i18nMessage;
  const blocked = Boolean((disabled ?? settings.disabled) || group?.disabled);
  const resolvedSize = size ?? group?.size ?? settings.size ?? "md";
  const resolvedVariant = variant ?? group?.variant ?? "outline";
  const resolvedStatus = status ?? group?.status ?? settings.status;
  const resolvedInvalid = attrs["aria-invalid"] ?? (resolvedStatus === "danger" ? true : undefined);
  const model = useColorValue({ value, defaultValue, format, disabled: blocked, disabledAlpha, onChange });
  const describedBy = describe(attrs["aria-describedby"]);
  const customTrigger = hideTrigger ? undefined : children;
  const reference = typeof customTrigger === "function" ? customTrigger({ describedBy }) : customTrigger;
  const fieldLabel = attrs["aria-label"] == null && attrs["aria-labelledby"] == null ? settings.labelId : undefined;
  const panelLabel = settings.labelTarget || attrs.role === "presentation" || attrs.role === "none" ? undefined : fieldLabel;
  const panelClassName = [
    hideTrigger && resolvedStatus && prefix + "-panel--status-" + resolvedStatus,
    className,
  ].filter(Boolean).join(" ") || undefined;
  const panel = <FormFieldContext.Provider value={{}}>
    <ColorPanel {...(hideTrigger ? {
      ...attrs, id: controlId, ref: ref as Ref<HTMLDivElement>, className: panelClassName,
      "data-form-composite": settings.hasOuterLabel ? "" : undefined,
      role: attrs.role ?? (describedBy || attrs["aria-label"] || attrs["aria-labelledby"] || panelLabel ? "group" : undefined),
      "aria-labelledby": attrs["aria-labelledby"] ?? panelLabel,
      "aria-describedby": describedBy,
      "aria-invalid": resolvedInvalid,
    } : reference ? { ...attrs, id: id !== reference.props.id ? id : undefined, className } : {})} model={model} format={format} disabled={blocked} disabledAlpha={disabledAlpha}
      showHistory={showHistory} showPreset={showPreset} historyColors={historyColors} presetColors={presetColors} />
  </FormFieldContext.Provider>;
  if (hideTrigger) return panel;
  return <Trigger trigger="click" placement="bottom-start" animationName="slide-dynamic-origin" popupOffset={4} {...triggerProps}
    openedClass={triggerProps?.openedClass ?? (reference ? undefined : prefix + "--open")}
    disabled={blocked || triggerProps?.disabled} content={panel}
    onOpenChange={open => { onOpenChange?.(open, model.formatted); triggerProps?.onOpenChange?.(open); }}>
    {reference ?? <button {...attrs} ref={ref as Ref<HTMLButtonElement>} id={controlId} type="button" disabled={blocked}
      aria-label={attrs["aria-label"] ?? labels.trigger}
      aria-labelledby={attrs["aria-labelledby"] ?? (fieldLabel ? fieldLabel + " " + actionId : undefined)}
      aria-describedby={describedBy} aria-invalid={resolvedInvalid} className={[prefix, prefix + "-size-" + resolvedSize, prefix + "--variant-" + resolvedVariant, resolvedStatus && prefix + "--status-" + resolvedStatus, blocked && prefix + "-disabled", className].filter(Boolean).join(" ")}>
      {fieldLabel && <span className={prefix + "-sr-only"} id={actionId}>{labels.trigger}</span>}
      <span className={prefix + "-preview"} style={{ backgroundColor: model.formatted }} />
      {showText && <span className={prefix + "-value"}>{model.formatted}</span>}
      <span className={prefix + "__border"} aria-hidden="true" />
      <span className={prefix + "__border-state"} aria-hidden="true" />
    </button>}
  </Trigger>;
});
export const ColorPicker = withPropsDefaults<ColorPickerProps, ColorPickerInstance>(PickerControl, colorPickerProps);
