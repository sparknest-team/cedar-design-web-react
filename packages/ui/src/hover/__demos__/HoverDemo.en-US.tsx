import { useState } from "react";
import { useHoverOverlay } from "@cedar-design/ui-react/hover";

export default function HoverDemo() {
  const { hovering, handleHovering } = useHoverOverlay();
  const [focusing, setFocusing] = useState(false);
  return (
    <CSpace direction="column" align="flex-start">
      <CHover value={handleHovering}>
        {(ref) => (
          <CButton
            ref={ref}
            style={{ position: "relative" }}
            onFocus={() => setFocusing(true)}
            onBlur={() => setFocusing(false)}
          >
            Hover or use Tab Focus
            <CHoverOverlay hovering={hovering} focusing={focusing} />
          </CButton>
        )}
      </CHover>
      <span role="status">
        Hover: {hovering ? "Yes" : "No"}; Focus: {focusing ? "Yes" : "No"}
      </span>
    </CSpace>
  );
}
