import { useState } from "react";

export default function PickupCode() {
  const [code, setCode] = useState<string | null>("");
  return (
    <div style={{ maxWidth: 420 }}>
      <CVerificationCode value={code} onValueChange={setCode} aria-label="verification code" />
      <p>Current value: {code || "No input"}</p>
    </div>
  );
}
