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
      <CCheckbox checked={hint} onValueChange={(checked) => setHint(checked === true)}>Floating hint</CCheckbox>
      <CCheckbox checked={error} onValueChange={(checked) => setError(checked === true)}>Explicit error state</CCheckbox>
      <CRadioGroup
        aria-label="Variant"
        variant="enclosed"
        size="sm"
        options={[...variants]}
        value={variant}
        onValueChange={(next) => setVariant(next as typeof variant)}
      />
      <CTime
        aria-label="Choose time"
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant={variant}
        placeholder="Choose time"
        hint={hint}
        status={error ? "danger" : undefined}
      />
      <output>{String(value ?? "")}</output>
    </CSpace>
  );
}
