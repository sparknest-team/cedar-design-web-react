import { useState } from "react";

export default function CompareCodeMask() {
  const [masked, setMasked] = useState(true);
  const [code, setCode] = useState<string | null>("2486");
  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={masked} onValueChange={(next) => setMasked(next === true)}>
        隐藏字符
      </CCheckbox>
      <CVerificationCode
        aria-label="描边验证码"
        length={4}
        variant="outline"
        masked={masked}
        maskSymbol="•"
        value={code}
        onValueChange={setCode}
      />
      <CVerificationCode
        aria-label="填充验证码"
        length={4}
        variant="filled"
        masked={masked}
        maskSymbol="*"
        value={code}
        onValueChange={setCode}
      />
    </CSpace>
  );
}
