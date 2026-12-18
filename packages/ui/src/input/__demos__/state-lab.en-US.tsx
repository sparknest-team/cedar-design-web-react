import { useState } from "react";
export default function InputStates() {
  const [value, setValue] = useState("Example content");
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
      <CInput
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
    </CSpace>
  );
}
