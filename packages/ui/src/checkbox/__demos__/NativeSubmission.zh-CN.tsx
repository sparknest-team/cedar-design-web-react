import { useId, useState } from "react";

export default function NativeSubmission() {
  const formId = useId();
  const checkboxId = useId();
  const [submitted, setSubmitted] = useState<string>();

  return <div style={{ display: "grid", gap: 10 }}>
    <div>
      <CCheckbox id={checkboxId} name="terms" value="accepted" required form={formId} />
      <label htmlFor={checkboxId}>同意配送条款</label>
    </div>
    <CCheckbox.Group name="channel" defaultValue={["email"]} aria-label="通知渠道">
      <CCheckbox value="email" form={formId}>邮件</CCheckbox>
      <CCheckbox value="sms" form={formId}>短信</CCheckbox>
    </CCheckbox.Group>
    <form id={formId} aria-label="原生配送表单" onSubmit={event => {
      event.preventDefault();
      setSubmitted(new URLSearchParams([...new FormData(event.currentTarget)].map(
        ([name, value]) => [name, String(value)],
      )).toString());
    }}>
      <CButton htmlType="submit">提交表单</CButton>
    </form>
    <output aria-label="表单提交值">{submitted ?? "—"}</output>
  </div>;
}
