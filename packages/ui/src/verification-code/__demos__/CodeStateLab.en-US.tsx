import { useState } from "react";

export default function CodeStateLab() {
  const [value, setValue] = useState<string | null>("123456");
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox
          checked={disabled}
          onValueChange={(next) => setDisabled(next === true)}
        >
          disabled
        </CCheckbox>
        <CCheckbox
          checked={readOnly}
          onValueChange={(next) => setReadOnly(next === true)}
        >
          readonly
        </CCheckbox>
      </CSpace>
      <CVerificationCode
        aria-label="Verification code"
        value={value}
        onValueChange={setValue}
        length={6}
        disabled={disabled}
        readOnly={readOnly}
      />
    </CSpace>
  );
}
