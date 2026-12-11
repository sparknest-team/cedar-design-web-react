import { useRef, useState } from "react";
import type { CheckboxInstance, CheckboxValue } from "@cedar-design/ui-react/checkbox";

export default function ControlValue() {
  const control = useRef<CheckboxInstance>(null);
  const [value, setValue] = useState(false);
  const [selected, setSelected] = useState<CheckboxValue[]>([0]);

  return <CSpace direction="column">
    <p>Boolean models return booleans. Array models use value Identify option. Current value: {String(value)}</p>
    <CCheckbox ref={control} checked={value} onValueChange={next => setValue(next === true)}>Enable notifications</CCheckbox>
    <CSpace wrap>
      <CButton size="sm" onClick={() => control.current?.toggle()}>Toggle selection</CButton>
      <CButton size="sm" onClick={() => control.current?.focus()}>Focus</CButton>
      <CButton size="sm" onClick={() => setValue(false)}>Reset</CButton>
    </CSpace>
    <p>Array model: {JSON.stringify(selected, null, 2)}</p>
    <CCheckbox checked={selected} value={0} onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>Number 0</CCheckbox>
    <CCheckbox checked={selected} value={false} onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>Boolean false</CCheckbox>
    <p>Read-only fields can receive focus. Disabled fields cannot be operated.; Enter/Space affects only the focused control.</p>
    <CCheckbox defaultChecked readOnly>Read only</CCheckbox>
    <CCheckbox defaultChecked disabled>Disabled</CCheckbox>
  </CSpace>;
}
