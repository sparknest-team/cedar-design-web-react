import { useState } from "react";
import { createPortal } from "react-dom";

export default function ExternalAction() {
  const [enabled, setEnabled] = useState(false);
  const [showWindow, setShowWindow] = useState(false);
  const [actions, setActions] = useState<HTMLDivElement | null>(null);
  const button = actions && createPortal(
    <CButton aria-expanded={showWindow} onClick={() => setShowWindow(open => !open)}>View delivery window</CButton>,
    actions,
  );
  return <div style={{ display: "grid", justifyItems: "start", gap: 8 }}>
    <CSwitch editMode="direct" aria-label="Delivery reminders" value={enabled}
      onValueChange={next => setEnabled(next === true)} checkedText="On" uncheckedText="Off"
      checkedIcon={button} uncheckedIcon={button} />
    <div ref={setActions} />
    {showWindow && <p>The delivery window is 14:00 to 18:00.</p>}
  </div>;
}
