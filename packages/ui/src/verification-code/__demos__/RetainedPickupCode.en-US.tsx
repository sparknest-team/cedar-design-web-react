import { Activity, useState } from "react";

export default function RetainedPickupCode() {
  const [visible, setVisible] = useState(true);
  const [accepted, setAccepted] = useState(false);

  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton size="sm" variant="outline" onClick={() => setVisible((current) => !current)}>
          {visible ? "Hide code" : "Show code"}
        </CButton>
      </div>
      <Activity mode={visible ? "visible" : "hidden"}>
        <CVerificationCode
          aria-label="Pickup verification code"
          length={4}
          type="text"
          defaultValue="A"
          onValueChange={() => setAccepted(false)}
          onFinish={() => setAccepted(true)}
        />
      </Activity>
      <output>{accepted ? "Code accepted" : "Awaiting entry"}</output>
    </CSpace>
  );
}
