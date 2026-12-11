import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

const marks = { 0: "0", 25: "25", 50: "50", 75: "75", 100: "100" };

export default function KeyboardInputs() {
  const [volume, setVolume] = useState<SliderModelValue>(30);
  const [pair, setPair] = useState<SliderModelValue>([20, 80]);
  return <CSpace direction="column" size="32px" style={{ padding: "24px 12px" }}>
    <CSlider value={volume} onValueChange={setVolume} step={5} marks={marks}
      showTicks showInput aria-label="Volume" />
    <CSlider value={pair} onValueChange={setPair} range showInput ariaLabel={["Minimum", "Maximum"]}
      formatTooltip={value => value + "%"} />
  </CSpace>;
}
