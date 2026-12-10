import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function SliderReadingDirection() {
  const [rtl, setRtl] = useState(false);
  const [limits, setLimits] = useState<SliderModelValue>([20, 60]);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>RTL</CCheckbox>
        <div dir={rtl ? "rtl" : "ltr"}>
          <CSlider range value={limits} onValueChange={setLimits} step={10} showTicks showTooltip="always"
            ariaLabel={["Lower bound", "Upper bound"]} />
        </div>
        <output aria-live="polite">{String(limits)}</output>
      </div>
    </CConfigProvider>
  );
}
