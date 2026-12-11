import { useState } from "react";

export default function SegmentedSizes() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const options = [
    { value: "stock", label: "库存" }, { value: "audit", label: "盘点", disabled: true },
    { value: "changes", label: "变更记录" },
  ];
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap size={12}>
        <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>禁用整组</CCheckbox>
        <CCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>设为只读</CCheckbox>
      </CSpace>
      <CSpace direction="column" align="flex-start" size={8}>
        {(["xs", "sm", "md", "lg", "xl"] as const).map(size => (
          <CSegmented key={size} size={size} disabled={disabled} readOnly={readOnly} defaultValue="stock"
            aria-label={"库存视图 " + size} options={options} />
        ))}
      </CSpace>
    </CSpace>
  );
}
