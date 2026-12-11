import { useState } from "react";

export default function ScrollbarThumbLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [scrolls, setScrolls] = useState(0);
  return (
    <div>
      <CButton onClick={() => setActive((value) => !value)}>Activate</CButton>
      <CButton onClick={() => setMounted((value) => !value)}>Mount</CButton>
      <CButton onMouseEnter={() => setActive(false)}>Hover while dragging to deactivate</CButton>
      <p>
        Scroll notifications {scrolls}. Drag a thumb, release, open context menu or blur the window; later
        movement must not replay. Fresh activation requires a fresh press.
      </p>
      {mounted && active && (
        <CScrollbar
          onScroll={() => setScrolls((value) => value + 1)}
          style={{ height: 160, width: 260, overflow: "auto" }}
        >
          <div style={{ height: 800, width: 700 }}>Drag the horizontal/vertical thumb</div>
        </CScrollbar>
      )}
    </div>
  );
}
