import { useState } from "react";
export default function InputStates() {
  const [value, setValue] = useState("Example content");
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
      <CInput
        value={value}
        onChange={(next) => setValue(next ?? "")}
        disabled={disabled}
        readOnly={readOnly}
      />
    </CSpace>
  );
}
