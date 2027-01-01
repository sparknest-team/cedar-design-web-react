import { useState } from "react";

export default function ValueBinding() {
  const [checked, setChecked] = useState(false);
  const [external, setExternal] = useState(false);
  return <>
    <CSpace wrap size="lg">
      <CRadio checked={checked} onChange={next => setChecked(next === true)}>Controlled state</CRadio>
      <CRadio checked={true}>Fixed "true"</CRadio>
      <CRadio checked={external}>External state</CRadio>
      <CRadio defaultChecked>Uncontrolled state</CRadio>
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
