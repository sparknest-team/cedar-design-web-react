import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

const variants = ["outline", "filled", "standard"] as const;

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeValue>("09:00");
  const [hint, setHint] = useState(false);
  const [error, setError] = useState(false);
  const [variant, setVariant] = useState<(typeof variants)[number]>("outline");

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={hint} onValueChange={(checked) => setHint(checked === true)}>浮动提示</CCheckbox>
      <CCheckbox checked={error} onValueChange={(checked) => setError(checked === true)}>显式错误状态</CCheckbox>
      <CRadioGroup
        aria-label="外观变体"
        variant="enclosed"
        size="sm"
        options={[...variants]}
        value={variant}
        onValueChange={(next) => setVariant(next as typeof variant)}
      />
      <CTime
        aria-label="选择时间"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant={variant}
        placeholder="请选择时间"
        hint={hint}
        status={error ? "danger" : undefined}
      />
      <output>{String(value ?? "")}</output>
    </CSpace>
  );
}
