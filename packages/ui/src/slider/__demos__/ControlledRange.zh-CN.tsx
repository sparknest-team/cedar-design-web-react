import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

export default function ControlledRange() {
  const [accepted, setAccepted] = useState<SliderModelValue>([30, 70]);
  const [proposed, setProposed] = useState<SliderModelValue>(50);
  return <CSpace direction="column" size="28px" style={{ padding: "24px 12px" }}>
    <CSlider value={accepted} onValueChange={setAccepted} range showTooltip="always" ariaLabel={["最小值", "最大值"]} />
    <CSlider value={50} onValueChange={setProposed} aria-label="受控模式拒绝更新" />
    <output>{String(proposed)}</output>
    <CSlider defaultValue={40} readOnly aria-label="只读" />
    <CSlider defaultValue={40} disabled aria-label="禁用" />
  </CSpace>;
}
