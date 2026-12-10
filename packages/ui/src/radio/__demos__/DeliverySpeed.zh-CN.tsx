import { useState } from "react";

export default function DeliverySpeed() {
  const [submitted, setSubmitted] = useState("");
  return <form onSubmit={event => {
    event.preventDefault();
    setSubmitted(String(new FormData(event.currentTarget).get("delivery-speed") ?? ""));
  }}>
    <CRadio.Group aria-label="配送速度" name="delivery-speed" defaultValue="standard">
      <CRadio required value="standard">标准配送</CRadio>
      <CRadio value="express">加急配送</CRadio>
    </CRadio.Group>
    <CButton htmlType="submit">保存配送方式</CButton>
    <output>{submitted}</output>
  </form>;
}
