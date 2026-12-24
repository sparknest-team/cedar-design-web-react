import { useState } from "react";

export default function ValueBinding() {
  const [checked, setChecked] = useState(false);
  const [external, setExternal] = useState(false);
  return <>
    <CSpace wrap size="lg">
      <CCheckbox checked={checked} onValueChange={next => setChecked(next === true)}>Controlled state</CCheckbox>
      <CCheckbox checked>Fixed checked</CCheckbox>
      <CCheckbox checked={external}>External state</CCheckbox>
      <CCheckbox defaultChecked>Uncontrolled state</CCheckbox>
    </CSpace>
    <div style={{ marginTop: 20 }}>
      <CButton status="primary" onClick={() => setExternal(previous => !previous)}>
        {external ? "Uncheck" : "Check"} external state
      </CButton>
    </div>
  </>;
}
