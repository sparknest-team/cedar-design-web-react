import { useState } from "react";

export default function ValueBinding() {
  const [checked, setChecked] = useState(false);
  const [external, setExternal] = useState(false);
  return <>
    <CSpace wrap size="lg">
      <CRadio modelValue={checked} onValueChange={next => setChecked(next === true)}>受控双向绑定</CRadio>
      <CRadio modelValue={true}>固定选中</CRadio>
      <CRadio modelValue={external}>外部控制状态</CRadio>
      <CRadio defaultValue>非受控初始选中</CRadio>
    </CSpace>
    <div style={{ marginTop: 20 }}>
      <CSpace wrap size="lg">
        <CButton status="primary" onClick={() => setExternal(previous => !previous)}>
          {external ? "取消选中" : "选中"}外部状态
        </CButton>
        <CButton onClick={() => { setChecked(false); setExternal(false); }}>重置全部</CButton>
      </CSpace>
    </div>
  </>;
}
