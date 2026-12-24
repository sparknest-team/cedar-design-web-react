import { useState } from "react";
export default function TextareaInteractionStates() {
  const [value, setValue] = useState("这是一段可以编辑的多行内容。");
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
      <CTextarea
        value={value}
        onValueChange={(next) => setValue(next ?? "")}
        disabled={disabled}
        readOnly={readOnly}
      />
    </CSpace>
  );
}
