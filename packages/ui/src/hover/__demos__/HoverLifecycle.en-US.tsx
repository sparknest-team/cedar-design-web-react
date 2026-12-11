import { useState } from "react";
import { useHoverOverlay } from "@cedar-design/ui-react/hover";

export default function HoverLifecycle() {
  const [pickup, setPickup] = useState(false);
  const { hovering, handleHovering } = useHoverOverlay();

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CButton size="sm" onClick={() => setPickup(value => !value)}>Replace preview target</CButton>
      <CHover value={handleHovering}>
        {ref => (
          <div key={pickup ? "pickup" : "delivery"} ref={ref} style={{ position: "relative", padding: 12, border: "1px solid var(--c-sys-color-border-default)" }}>
            {pickup ? "Pickup preview" : "Delivery preview"}
            <CHover.Overlay hovering={hovering} />
          </div>
        )}
      </CHover>
      <output>{hovering ? "Pointer over preview" : "Pointer outside preview"}</output>
    </CSpace>
  );
}
