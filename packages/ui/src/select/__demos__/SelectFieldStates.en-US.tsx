import { useState } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;

const options = [
  { label: "Engineering", value: "dev" },
  { label: "Design", value: "design" },
  { label: "Operations", value: "ops", disabled: true },
];

export default function SelectFieldStates() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [value, setValue] = useState<DemoSelectValue>("design");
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
      <CSelect
        value={value}
        onValueChange={setValue}
        options={options}
        clearable
        disabled={disabled}
        readOnly={readOnly}
        aria-label="Select department"
      />
    </CSpace>
  );
}
