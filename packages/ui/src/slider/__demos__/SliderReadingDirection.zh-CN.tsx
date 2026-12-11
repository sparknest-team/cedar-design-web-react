import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

export default function SliderReadingDirection() {
  const [rtl, setRtl] = useState(false);
  const [limits, setLimits] = useState<SliderModelValue>([20, 60]);
  return (
    <div>
      <CCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>RTL</CCheckbox>
      <div dir={rtl ? "rtl" : "ltr"}>
        <CSlider range value={limits} onValueChange={setLimits} step={10} showTicks showTooltip="always"
          ariaLabel={["下限", "上限"]} />
      </div>
      <output aria-live="polite">{String(limits)}</output>
    </div>
  );
}
