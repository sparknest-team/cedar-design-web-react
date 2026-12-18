import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

const variants = ["outline", "filled", "standard"] as const;

export default function FieldAppearance() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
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
      <CTimeRange
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        variant={variant}
        placeholder={["Start time", "End time"]}
        hint={hint}
        status={error ? "danger" : undefined}
        separator=" → "
      />
      <span>{value?.join(" → ")}</span>
    </CSpace>
  );
}
