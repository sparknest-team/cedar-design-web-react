import { useId, useState } from "react";

export default function RadioNativeReset() {
  const formId = useId();
  const [method, setMethod] = useState("door");
  const [blocked, setBlocked] = useState(false);

  return <section>
    <form id={formId} aria-label="配送表单" onReset={event => {
      if (blocked) event.preventDefault();
    }} />

    <CRadio.Group aria-label="配送速度" name="speed" defaultValue="standard">
      <CRadio form={formId} value="standard">标准配送</CRadio>
      <CRadio form={formId} value="express">加急配送</CRadio>
    </CRadio.Group>
    <CRadio.Group aria-label="取货方式" name="method" value={method}
      onValueChange={value => setMethod(String(value))}>
      <CRadio form={formId} value="door">送到门口</CRadio>
      <CRadio form={formId} value="locker">放入自提柜</CRadio>
    </CRadio.Group>
    <CCheckbox checked={blocked} onValueChange={next => setBlocked(next === true)}>阻止重置</CCheckbox>
    <CButton htmlType="reset" form={formId}>重置配送表单</CButton>
  </section>;
}
