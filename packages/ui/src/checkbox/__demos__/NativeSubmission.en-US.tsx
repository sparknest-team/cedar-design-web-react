import { useId, useState } from "react";

export default function NativeSubmission() {
  const formId = useId();
  const checkboxId = useId();
  const [submitted, setSubmitted] = useState<string>();

  return <div style={{ display: "grid", gap: 10 }}>
    <div>
      <CCheckbox id={checkboxId} name="terms" value="accepted" required form={formId} />
      <label htmlFor={checkboxId}>Accept delivery terms</label>
    </div>
    <CCheckbox.Group name="channel" defaultValue={["email"]} aria-label="Notification channels">
      <CCheckbox value="email" form={formId}>Email</CCheckbox>
      <CCheckbox value="sms" form={formId}>SMS</CCheckbox>
    </CCheckbox.Group>
    <form id={formId} aria-label="Native delivery form" onSubmit={event => {
      event.preventDefault();
      setSubmitted(new URLSearchParams([...new FormData(event.currentTarget)].map(
        ([name, value]) => [name, String(value)],
      )).toString());
    }}>
      <CButton htmlType="submit">Submit form</CButton>
    </form>
    <output aria-label="Submitted form values">{submitted ?? "—"}</output>
  </div>;
}
