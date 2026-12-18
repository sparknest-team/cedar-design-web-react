import { useState } from "react";
export default function TextareaInteractionStates() {
  const [value, setValue] = useState("This multiline text can be edited.");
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
      <CTextarea
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
      />
    </CSpace>
  );
}
