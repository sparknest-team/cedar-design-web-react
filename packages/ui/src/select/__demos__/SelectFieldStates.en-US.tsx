import { useState } from "react";
import type { SelectProps } from "@cedar-design/ui-react/select";
const options = [
  { label: "Engineering", value: "dev" },
  { label: "Design", value: "design" },
  { label: "Operations", value: "ops", disabled: true },
];
export default function SelectFieldStates() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [error, setError] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("design");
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
      <CSelect
        value={value}
        onValueChange={setValue}
        options={options}
        clearable
        disabled={disabled}
        readOnly={readOnly}
        status={error ? "danger" : undefined}
        aria-label="Select department"
      />
    </CSpace>
  );
}
