import { useState } from "react";

export default function DeliverySpeed() {
  const [submitted, setSubmitted] = useState("");
  return <form onSubmit={event => {
    event.preventDefault();
    setSubmitted(String(new FormData(event.currentTarget).get("delivery-speed") ?? ""));
  }}>
    <CRadio.Group aria-label="Delivery speed" name="delivery-speed" defaultValue="standard">
      <CRadio required value="standard">Standard delivery</CRadio>
      <CRadio value="express">Express delivery</CRadio>
    </CRadio.Group>
    <CButton htmlType="submit">Save delivery method</CButton>
    <output>{submitted}</output>
  </form>;
}
