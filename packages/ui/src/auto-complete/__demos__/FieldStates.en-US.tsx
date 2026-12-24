import { useState } from "react";

const options = [
  { value: "Engineering" },
  { value: "Engineering platform" },
  { value: "Design" },
];

export default function FieldStates() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [value, setValue] = useState<string | null>("Engineering");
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
          checked={readonly}
          onValueChange={(next) => setReadonly(next === true)}
        >
          readonly
        </CCheckbox>
      </CSpace>
      <CAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        clearable
        disabled={disabled}
        readOnly={readonly}
        aria-label="Suggestions"
      />
    </CSpace>
  );
}
