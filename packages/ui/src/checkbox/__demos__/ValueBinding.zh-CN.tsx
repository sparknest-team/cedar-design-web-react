import { useState } from "react";

export default function ValueBinding() {
  const [checked, setChecked] = useState(false);
  const [external, setExternal] = useState(false);
  return <>
    <CSpace wrap size="lg">
      <CCheckbox checked={checked} onValueChange={next => setChecked(next === true)}>v-model</CCheckbox>
      <CCheckbox checked>binding value</CCheckbox>
      <CCheckbox checked={external}>binding value2</CCheckbox>
      <CCheckbox defaultChecked>uncontrolled state</CCheckbox>
    </CSpace>
    <div style={{ marginTop: 20 }}>
      <CButton status="primary" onClick={() => setExternal(previous => !previous)}>
        {external ? "uncheck" : "check"} value2
      </CButton>
    </div>
  </>;
}
