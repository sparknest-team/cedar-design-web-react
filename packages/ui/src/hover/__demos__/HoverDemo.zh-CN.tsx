import { useState } from "react";
import { useHoverOverlay } from "@cedar-design/ui-react/hover";

export default function DeliveryHover() {
  const { hovering, handleHovering } = useHoverOverlay();
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CHover value={handleHovering}>
        {(ref) => (
          <CButton
            ref={ref}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            style={{ position: "relative" }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
          >
            配送详情
            <CHover.Overlay hovering={hovering} focusing={focused} />
          </CButton>
        )}
      </CHover>
      {open && <p style={{ margin: 0 }}>配送需要两个工作日。</p>}
      <CHover
        device="desktop"
        value={{ color: "teal", textDecoration: "underline" }}
      >
        {(ref) => <span ref={ref}>配送范围</span>}
      </CHover>
    </CSpace>
  );
}
