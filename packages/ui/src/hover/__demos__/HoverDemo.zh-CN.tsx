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
            将鼠标移入，或用 Tab 聚焦
            <CHoverOverlay hovering={hovering} focusing={focusing} />
          </CButton>
        )}
      </CHover>
      <span role="status">
        悬停：{hovering ? "是" : "否"}；焦点：{focusing ? "是" : "否"}
      </span>
    </CSpace>
  );
}
