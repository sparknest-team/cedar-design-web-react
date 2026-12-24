import { useState } from "react";

export default function ValueBinding() {
  const [checked, setChecked] = useState(false);
  const [external, setExternal] = useState(false);
  return <>
    <CSpace wrap size="lg">
      <CCheckbox checked={checked} onValueChange={next => setChecked(next === true)}>受控双向绑定</CCheckbox>
      <CCheckbox checked>固定选中</CCheckbox>
      <CCheckbox checked={external}>外部控制状态</CCheckbox>
      <CCheckbox defaultChecked>非受控初始选中</CCheckbox>
    </CSpace>
    <div style={{ marginTop: 20 }}>
      <CButton status="primary" onClick={() => setExternal(previous => !previous)}>
        {external ? "取消选中" : "选中"}外部状态
      </CButton>
    </div>
  </>;
}
