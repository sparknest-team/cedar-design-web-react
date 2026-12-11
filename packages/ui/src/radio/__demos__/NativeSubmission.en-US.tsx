import { useId, useState } from "react";

export default function NativeSubmission() {
  const formId = useId();
  const [stopArrows, setStopArrows] = useState(false);
  const [submitted, setSubmitted] = useState<string>();

  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={stopArrows} onValueChange={next => setStopArrows(next === true)}>Cancel arrow navigation</CCheckbox>
    <CRadio.Group name="speed" aria-label="Shipping speed">
      <CRadio form={formId} required value="standard" onKeyDown={event => {
        if (stopArrows && event.key.startsWith("Arrow")) event.preventDefault();
      }}>Standard</CRadio>
      <CRadio form={formId} value="express" onKeyDown={event => {
        if (stopArrows && event.key.startsWith("Arrow")) event.preventDefault();
      }}>Express</CRadio>
    </CRadio.Group>
    <form id={formId} aria-label="Native delivery form" onSubmit={event => {
      event.preventDefault();
      setSubmitted(String(new FormData(event.currentTarget).get("speed")));
    }}>
      <CButton htmlType="submit">Submit form</CButton>
    </form>
    <output aria-label="Submitted form values">{submitted ?? "—"}</output>
  </div>;
}
