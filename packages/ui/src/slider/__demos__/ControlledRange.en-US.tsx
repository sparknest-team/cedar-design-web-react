import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

export default function ControlledRange() {
  const [accepted, setAccepted] = useState<SliderModelValue>([30, 70]);
  const [proposed, setProposed] = useState<SliderModelValue>(50);
  return <CSpace direction="column" size="28px" style={{ padding: "24px 12px" }}>
    <CSlider value={accepted} onValueChange={setAccepted} range showTooltip="always" ariaLabel={["Minimum", "Maximum"]} />
    <CSlider value={50} onValueChange={setProposed} aria-label="Controlled rejection" />
    <output>{String(proposed)}</output>
    <CSlider defaultValue={40} readOnly aria-label="Read only" />
    <CSlider defaultValue={40} disabled aria-label="Disabled" />
  </CSpace>;
}
