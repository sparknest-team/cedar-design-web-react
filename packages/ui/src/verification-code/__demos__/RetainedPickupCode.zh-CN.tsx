import { Activity, useState } from "react";

export default function RetainedPickupCode() {
  const [visible, setVisible] = useState(true);
  const [accepted, setAccepted] = useState(false);

  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton size="sm" variant="outline" onClick={() => setVisible((current) => !current)}>
          {visible ? "隐藏验证码" : "显示验证码"}
        </CButton>
      </div>
      <Activity mode={visible ? "visible" : "hidden"}>
        <CVerificationCode
          aria-label="取件验证码"
          length={4}
          type="text"
          defaultValue="A"
          onValueChange={() => setAccepted(false)}
          onFinish={() => setAccepted(true)}
        />
      </Activity>
      <output>{accepted ? "验证码已接受" : "等待输入"}</output>
    </CSpace>
  );
}
