import { useState } from "react";

export default function InputNumberDemo() {
  const [value, setValue] = useState<number | null | undefined>(12);
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [clearable, setClearable] = useState(true);
  const [hint, setHint] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <CCheckbox
          checked={disabled}
          onValueChange={(next) => setDisabled(next === true)}
          editMode="direct"
        >
          禁用
        </CCheckbox>
        <CCheckbox
          checked={readonly}
          onValueChange={(next) => setReadonly(next === true)}
          editMode="direct"
        >
          只读
        </CCheckbox>
        <CCheckbox
          checked={clearable}
          onValueChange={(next) => setClearable(next === true)}
          editMode="direct"
        >
          可清空
        </CCheckbox>
        <CCheckbox
          checked={hint}
          onValueChange={(next) => setHint(next === true)}
          editMode="direct"
        >
          浮动提示
        </CCheckbox>
      </div>
      <CInputNumber
        value={value}
        onValueChange={setValue}
        disabled={disabled}
        readOnly={readonly}
        clearable={clearable}
        hint={hint}
        placeholder="数量"
      />
      <output>业务数值：{value ?? "空值"}</output>
    </div>
  );
}
