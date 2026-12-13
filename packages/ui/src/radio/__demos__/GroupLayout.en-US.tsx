import { useState } from "react";

export default function GroupLayout() {
  const [vertical, setVertical] = useState(false);
  const [buttons, setButtons] = useState(true);
  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>Vertical layout</CCheckbox>
    <CCheckbox checked={buttons} onValueChange={next => setButtons(next === true)}>Capsule appearance</CCheckbox>
    <CRadio.Group aria-label="Shipping speed" orientation={vertical ? "vertical" : "horizontal"}
      variant={buttons ? "capsule" : "default"} defaultValue="standard">
      <CRadio value="standard">Standard</CRadio>
      <CRadio value="express">Express</CRadio>
    </CRadio.Group>
  </div>;
}
