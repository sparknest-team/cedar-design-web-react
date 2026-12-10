import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function DecimalSliderGrid() {
  const [ratio, setRatio] = useState<SliderModelValue>(0.1);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ paddingInline: 12 }}>
        <CSlider min="0" max="0.3" step="0.1" showTicks showInput
          marks={{ 0: "0", 0.1: "0.1", 0.2: "0.2", 0.3: "0.3" }}
          ariaLabel="Mix ratio" value={ratio} onValueChange={setRatio}
          formatTooltip={amount => amount.toFixed(1)} />
        <output aria-live="polite">Mix ratio: {ratio === null ? "—" : String(ratio)}</output>
      </div>
    </CConfigProvider>
  );
}
