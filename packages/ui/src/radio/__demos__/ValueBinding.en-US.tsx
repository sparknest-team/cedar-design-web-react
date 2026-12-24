import { useState } from "react";

export default function ValueBinding() {
  const [checked, setChecked] = useState(false);
  const [external, setExternal] = useState(false);
  return <>
    <CSpace wrap size="lg">
      <CRadio modelValue={checked} onValueChange={next => setChecked(next === true)}>Controlled state</CRadio>
      <CRadio modelValue={true}>Fixed "true"</CRadio>
      <CRadio modelValue={external}>External state</CRadio>
      <CRadio defaultValue>Uncontrolled state</CRadio>
    </CSpace>
    <div style={{ marginTop: 20 }}>
      <CSpace wrap size="lg">
        <CButton status="primary" onClick={() => setExternal(previous => !previous)}>
          {external ? "Uncheck" : "Check"} external state
        </CButton>
        <CButton onClick={() => { setChecked(false); setExternal(false); }}>Reset all</CButton>
      </CSpace>
    </div>
  </>;
}
