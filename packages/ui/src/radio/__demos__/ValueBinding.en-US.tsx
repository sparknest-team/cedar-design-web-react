import { useState } from "react";

export default function ValueBinding() {
  const [checked, setChecked] = useState(false);
  const [external, setExternal] = useState(false);
  return <>
    <CSpace wrap size="lg">
      <CRadio modelValue={checked} onValueChange={next => setChecked(next === true)}>v-model</CRadio>
      <CRadio modelValue={true}>binding "true"</CRadio>
      <CRadio modelValue={external}>binding value2</CRadio>
      <CRadio defaultValue>uncontrolled state</CRadio>
    </CSpace>
    <div style={{ marginTop: 20 }}>
      <CSpace wrap size="lg">
        <CButton status="primary" onClick={() => setExternal(previous => !previous)}>
          {external ? "uncheck" : "check"} value2
        </CButton>
        <CButton onClick={() => { setChecked(false); setExternal(false); }}>reset all</CButton>
      </CSpace>
    </div>
  </>;
}
