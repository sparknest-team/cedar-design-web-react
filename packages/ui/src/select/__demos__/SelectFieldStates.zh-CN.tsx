import { useState } from "react";

type DemoSelectValue = string | number | boolean | Record<string, unknown> | (string | number | boolean | Record<string, unknown>)[] | null | undefined;

const options = [
  { label: "研发", value: "dev" },
  { label: "设计", value: "design" },
  { label: "运营", value: "ops", disabled: true },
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
      <CSelect
        value={value}
        onChange={setValue}
        options={options}
        clearable
        disabled={disabled}
        readOnly={readOnly}
        aria-label="选择部门"
      />
    </CSpace>
  );
}
