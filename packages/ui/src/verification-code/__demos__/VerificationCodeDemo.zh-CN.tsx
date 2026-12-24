import { useState } from "react";

export default function PickupCode() {
  const [code, setCode] = useState<string | null>("");
  return (
    <div style={{ maxWidth: 420 }}>
      <CVerificationCode value={code} onValueChange={setCode} aria-label="验证码" />
      <p>当前值：{code || "未输入"}</p>
    </div>
  );
}
