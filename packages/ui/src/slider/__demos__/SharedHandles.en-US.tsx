import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

export default function SharedHandles() {
  const [value, setValue] = useState<SliderModelValue>(45);
  return <CSpace direction="column" size="36px" style={{ padding: "32px 12px" }}>
    <CSlider value={value} onValueChange={setValue} showTooltip="always" aria-label="Always visible" />
    <CSlider value={value} onValueChange={setValue} showTooltip={false} aria-label="Custom size"
      activeColor="#722ed1" thumbColor="#f4edff" trackHeight={8} thumbSize={24} />
    <CSlider value={value} onValueChange={setValue} aria-label="Custom handle"
      renderButton={({ currentValue }) => <span style={{
        display: "flex", alignItems: "center", justifyContent: "center", width: 28, height: 28,
        border: "1px solid currentColor", borderRadius: "50%", background: "white",
        transform: "translate(-6px, -6px)",
      }}>{currentValue}</span>} />
  </CSpace>;
}
