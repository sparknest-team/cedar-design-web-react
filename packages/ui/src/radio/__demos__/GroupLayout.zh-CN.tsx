import { useState } from "react";

export default function GroupLayout() {
  const [vertical, setVertical] = useState(false);
  const [buttons, setButtons] = useState(true);
  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>垂直布局</CCheckbox>
    <CCheckbox checked={buttons} onValueChange={next => setButtons(next === true)}>胶囊分段外观</CCheckbox>
    <CRadio.Group aria-label="配送速度" orientation={vertical ? "vertical" : "horizontal"}
      variant={buttons ? "capsule" : "default"} defaultValue="standard">
      <CRadio value="standard">标准</CRadio>
      <CRadio value="express">加急</CRadio>
    </CRadio.Group>
  </div>;
}
