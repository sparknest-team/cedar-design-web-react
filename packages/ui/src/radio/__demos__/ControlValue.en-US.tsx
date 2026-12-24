import { useRef, useState } from "react";
import type { RadioInstance, RadioValue } from "@cedar-design/ui-react/radio";

export default function ControlValue() {
  const control = useRef<RadioInstance>(null);
  const [value, setValue] = useState<RadioValue | null>(null);

  return <CSpace direction="column">
    <p>null means unselected. Selecting the same item again keeps it selected. Current value: {value === null ? "" : String(value)}</p>
    <CRadio ref={control} modelValue={value} value={false} onValueChange={setValue}>Select false Item</CRadio>
    <CSpace wrap>
      <CButton size="sm" onClick={() => control.current?.select()}>Selected</CButton>
      <CButton size="sm" onClick={() => control.current?.focus()}>Focus</CButton>
      <CButton size="sm" onClick={() => setValue(null)}>Reset</CButton>
    </CSpace>
    <p>Read-only fields can receive focus while disabled fields cannot be operated; Enter/Space affects only the focused control.</p>
    <CRadio defaultValue readOnly>Read only</CRadio>
    <CRadio defaultValue disabled>Disabled</CRadio>
  </CSpace>;
}
