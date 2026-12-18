import { useState } from "react";
export default function NumberStates() {
  const [value, setValue] = useState<number | null | undefined>(3);
  const [disabled, setDisabled] = useState(false),
    [readOnly, setReadOnly] = useState(false),
    [error, setError] = useState(false);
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
        <CCheckbox
          checked={error}
          onValueChange={(next) => setError(next === true)}
        >
          error
        </CCheckbox>
      </CSpace>
      <CInputNumber
        min={0}
        max={10}
        value={value}
        onValueChange={setValue}
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
    </CSpace>
  );
}
