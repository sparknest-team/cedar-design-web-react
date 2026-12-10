import { useState } from "react";

export default function NativeFieldset() {
  const [paused, setPaused] = useState(true);
  const [submitted, setSubmitted] = useState("");
  const methods: Record<string, string> = {
    standard: "标准配送", pickup: "自提", express: "快递", scheduled: "预约配送",
  };
  return <form onSubmit={event => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("method");
    setSubmitted(typeof value === "string" ? methods[value] ?? "" : "");
  }} style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={paused} onValueChange={next => setPaused(next === true)}>暂停快递</CCheckbox>
    <CRadio.Group editMode="direct" name="method" aria-label="配送方式" defaultValue="standard" orientation="vertical">
      <CRadio value="standard">标准配送</CRadio>
      <fieldset disabled={paused}>
        <legend><CRadio value="pickup">自提</CRadio></legend>
        <CRadio value="express">快递</CRadio>
      </fieldset>
      <CRadio value="scheduled">预约配送</CRadio>
    </CRadio.Group>
    <CButton htmlType="submit">提交配送方式</CButton>
    <output aria-label="已提交配送方式">{submitted || "尚未提交"}</output>
  </form>;
}
