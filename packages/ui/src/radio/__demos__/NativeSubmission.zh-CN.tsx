import { useId, useState } from "react";

export default function NativeSubmission() {
  const formId = useId();
  const [stopArrows, setStopArrows] = useState(false);
  const [submitted, setSubmitted] = useState<string>();

  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={stopArrows} onValueChange={next => setStopArrows(next === true)}>拦截方向键</CCheckbox>
    <CRadio.Group name="speed" aria-label="配送速度">
      <CRadio form={formId} required value="standard" onKeyDown={event => {
        if (stopArrows && event.key.startsWith("Arrow")) event.preventDefault();
      }}>标准</CRadio>
      <CRadio form={formId} value="express" onKeyDown={event => {
        if (stopArrows && event.key.startsWith("Arrow")) event.preventDefault();
      }}>加急</CRadio>
    </CRadio.Group>
    <form id={formId} aria-label="原生配送表单" onSubmit={event => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get("speed")));
    }}>
      <CButton htmlType="submit">提交表单</CButton>
    </form>
    <output aria-label="表单提交值">{submitted ?? "—"}</output>
  </div>;
}
