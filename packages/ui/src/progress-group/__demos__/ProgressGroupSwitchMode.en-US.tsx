import { useState } from "react";
import type { ProgressGroupMode } from "@cedar-design/ui-react/progress-group";

const items = [
  { label: "Packed", value: 40, color: "#007f84" },
  { label: "In transit", value: 30, color: "#396ed1" },
];

export default function ProgressGroupSwitchMode() {
  const [mode, setMode] = useState<ProgressGroupMode>("line");
  function switchMode() {
    setMode(current => current === "line" ? "circle" : "line");
  }
  return (
    <section>
      <CButton onClick={switchMode}>Switch progress layout</CButton>
      <p><output>{mode === "line" ? "Line layout" : "Ring layout"}</output></p>
      <CProgressGroup items={items} mode={mode} showText aria-label="Shipment progress" aria-keyshortcuts="M"
        onKeyDown={event => {
          if (!event.defaultPrevented && event.key.toLowerCase() === "m") switchMode();
        }} />
    </section>
  );
}
