"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useContext, useState } from "react";
import { ColorPicker, type ColorPickerInstance } from "../color-picker";
import { ChoicePresentation, splitPresentation } from "../checkbox/ChoicePresentation";
import { FormFieldContext, useFieldEmptyValues, useFormField } from "../form/context";
import { InputGroupContext } from "../input/context";
import { colorProps, type ColorProps, type ColorValue } from "./props";

const ColorControl = forwardRef<ColorPickerInstance, ColorProps>(function Color(props, ref) {
  const { control, presentation } = splitPresentation<ColorValue, ColorProps>(props);
  const { value, defaultValue, onValueChange, onChange, colorPickerProps, readOnly, id, ...attrs } = control;
  const { settings, controlId } = useFormField(id);
  useFieldEmptyValues(settings, presentation.emptyValues);
  const [local, setLocal] = useState<ColorValue>(defaultValue);
  const controlled = Object.hasOwn(props, "value");
  const current = controlled ? value : local;
  function publish(next: ColorValue) {
    if (!controlled) setLocal(next);
    onValueChange?.(next);
    onChange?.(next);
  }
  const group = useContext(InputGroupContext);
  const blocked = Boolean((attrs.disabled ?? group?.disabled ?? settings.disabled) || (readOnly ?? group?.readOnly ?? settings.readOnly));
  const resolvedSize = attrs.size ?? colorPickerProps?.size ?? group?.size ?? settings.size;
  const resolvedVariant = attrs.variant ?? colorPickerProps?.variant ?? group?.variant ?? "outline";
  const resolvedStatus = attrs.status ?? colorPickerProps?.status ?? group?.status ?? settings.status;
  const resolvedError = attrs.error ?? colorPickerProps?.error ?? settings.invalid;
  const picker = { ...colorPickerProps, ...attrs, size: resolvedSize, variant: resolvedVariant, status: resolvedStatus, error: resolvedError, disabled: blocked, onValueChange: undefined };
  if (!(presentation.readPretty ?? settings.readPretty) && (presentation.editMode ?? settings.editMode ?? "direct") === "direct") {
    const trigger = picker.triggerProps;
    return <FormFieldContext.Provider value={{ ...settings, register: undefined, registerEmptyValues: undefined }}>
      <ColorPicker {...picker} ref={ref ?? colorPickerProps?.ref} id={controlId} value={current ?? ""} hideTrigger={false}
        triggerProps={{
          ...trigger,
          open: presentation.open ?? trigger?.open,
          defaultOpen: presentation.defaultOpen ?? trigger?.defaultOpen,
          popupContainer: presentation.popupContainer ?? trigger?.popupContainer,
        }}
        onOpenChange={(open, color) => {
          presentation.onOpenChange?.(open);
          picker.onOpenChange?.(open, color);
        }}
        onChange={next => { publish(next); settings.notify?.("change"); }} />
    </FormFieldContext.Provider>;
  }
  return <ChoicePresentation presentation={presentation} value={current} publish={publish}
    id={controlId} attrs={attrs} blocked={blocked} clearFallback={defaultValue}
    renderControl={(draft, update, pending) => <ColorPicker {...picker} status={attrs.status ?? colorPickerProps?.status ?? group?.status} error={attrs.error ?? colorPickerProps?.error} ref={ref ?? colorPickerProps?.ref} id={undefined}
      style={undefined} className={undefined} hideTrigger value={draft ?? ""} disabled={blocked || pending} onChange={update} />} />;
});

export const Color = withPropsDefaults<ColorProps, ColorPickerInstance>(ColorControl, colorProps);
