import { useState } from "react";

export default function NumberStates() {
  const [value, setValue] = useState<number | null | undefined>(3);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox
          checked={disabled}
          onChange={(next) => setDisabled(next === true)}
        >
          disabled
        </CCheckbox>
        <CCheckbox
          checked={readOnly}
          onChange={(next) => setReadOnly(next === true)}
        >
          readonly
        </CCheckbox>
      </CSpace>
      <CInputNumber
        min={0}
        max={10}
        value={value}
        onChange={setValue}
        disabled={disabled}
        readOnly={readOnly}
      />
    </CSpace>
  );
}
