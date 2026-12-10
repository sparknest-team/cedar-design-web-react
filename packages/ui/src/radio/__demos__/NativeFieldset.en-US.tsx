import { useState } from "react";

export default function NativeFieldset() {
  const [paused, setPaused] = useState(true);
  const [submitted, setSubmitted] = useState("");
  const methods: Record<string, string> = {
    standard: "Standard delivery", pickup: "Pickup", express: "Express courier", scheduled: "Scheduled delivery",
  };
  return <form onSubmit={event => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("method");
    setSubmitted(typeof value === "string" ? methods[value] ?? "" : "");
  }} style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={paused} onValueChange={next => setPaused(next === true)}>Pause express courier</CCheckbox>
    <CRadio.Group editMode="direct" name="method" aria-label="Delivery method" defaultValue="standard" orientation="vertical">
      <CRadio value="standard">Standard delivery</CRadio>
      <fieldset disabled={paused}>
        <legend><CRadio value="pickup">Pickup</CRadio></legend>
        <CRadio value="express">Express courier</CRadio>
      </fieldset>
      <CRadio value="scheduled">Scheduled delivery</CRadio>
    </CRadio.Group>
    <CButton htmlType="submit">Submit delivery method</CButton>
    <output aria-label="Submitted delivery method">{submitted || "No submission yet"}</output>
  </form>;
}
