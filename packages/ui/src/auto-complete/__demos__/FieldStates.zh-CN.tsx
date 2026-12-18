import { useState } from "react";
const options = [{ value: "研发" }, { value: "研发平台" }, { value: "设计" }];

export default function FieldStates() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [error, setError] = useState(false);
  const [value, setValue] = useState<string | null>("研发");
  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox
          checked={disabled}
          onValueChange={(next) => setDisabled(Boolean(next))}
        >
          disabled
        </CCheckbox>
        <CCheckbox
          checked={readonly}
          onValueChange={(next) => setReadonly(Boolean(next))}
        >
          readonly
        </CCheckbox>
        <CCheckbox
          checked={error}
          onValueChange={(next) => setError(Boolean(next))}
        >
          error
        </CCheckbox>
      </CSpace>
      <CAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        clearable
        disabled={disabled}
        readOnly={readonly}
        status={error ? "danger" : undefined}
        aria-label="输入建议"
      />
    </CSpace>
  );
}
