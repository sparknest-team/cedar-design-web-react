import { Activity, useState, useRef } from "react";
import type { ScrollbarInstance } from "@cedar-design/ui-react/scrollbar";

export default function ScrollbarLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const live = useRef<ScrollbarInstance>(null);
  const saved = useRef<ScrollbarInstance>(null);
  return (
    <div>
      <CButton
        onClick={() => {
          saved.current = live.current;
        }}
      >
        Remember handle
      </CButton>
      <CButton onClick={() => setActive((value) => !value)}>Activate</CButton>
      <CButton onClick={() => setMounted((value) => !value)}>Mount</CButton>
      <CButton onClick={() => saved.current?.scrollTo(100, 100)}>Retained scroll</CButton>
      <CButton onClick={() => live.current?.scrollTo(0, 0)}>Origin</CButton>
      <p>
        Remember the handle, deactivate or unmount, then call it. It must be inert. Activate for fresh
        commands; zero coordinates must work.
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CScrollbar ref={live} style={{ height: 160, width: 260, overflow: "auto" }}>
            <div style={{ height: 800, width: 700 }}>Scrollable content</div>
          </CScrollbar>
        </Activity>
      )}
    </div>
  );
}
