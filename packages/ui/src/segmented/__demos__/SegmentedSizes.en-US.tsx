import { useState } from "react";

export default function SegmentedSizes() {
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const options = [
    { value: "stock", label: "Stock" }, { value: "audit", label: "Audit", disabled: true },
    { value: "changes", label: "Changes" },
  ];
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap size={12}>
        <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disable groups</CCheckbox>
        <CCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>Read only</CCheckbox>
      </CSpace>
      <CSpace direction="column" align="flex-start" size={8}>
        {(["xs", "sm", "md", "lg", "xl"] as const).map(size => (
          <CSegmented key={size} size={size} disabled={disabled} readOnly={readOnly} defaultValue="stock"
            aria-label={"Inventory view " + size} options={options} />
        ))}
      </CSpace>
    </CSpace>
  );
}
