import { useState } from "react";
export default function RateStateLab() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [value, setValue] = useState<number | null>(3);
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
      <CRate
        value={value}
        onValueChange={setValue}
        disabled={disabled}
        readOnly={readOnly}
      />
    </CSpace>
  );
}
