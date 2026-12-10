import { useId, useState } from "react";

export default function RadioNativeReset() {
  const formId = useId();
  const [method, setMethod] = useState("door");
  const [blocked, setBlocked] = useState(false);

  return <section>
    <form id={formId} aria-label="Shipping form" onReset={event => {
      if (blocked) event.preventDefault();
    }} />

    <CRadio.Group aria-label="Shipping speed" name="speed" defaultValue="standard">
      <CRadio form={formId} value="standard">Standard shipping</CRadio>
      <CRadio form={formId} value="express">Express shipping</CRadio>
    </CRadio.Group>
    <CRadio.Group aria-label="Pickup method" name="method" value={method}
      onValueChange={value => setMethod(String(value))}>
      <CRadio form={formId} value="door">At the door</CRadio>
      <CRadio form={formId} value="locker">In a locker</CRadio>
    </CRadio.Group>
    <CCheckbox checked={blocked} onValueChange={next => setBlocked(next === true)}>Block reset</CCheckbox>
    <CButton htmlType="reset" form={formId}>Reset shipping form</CButton>
  </section>;
}
