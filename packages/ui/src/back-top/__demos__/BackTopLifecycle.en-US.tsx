import { Activity, useRef, useState } from "react";
import type { BackTopInstance } from "@cedar-design/ui-react/back-top";
export default function BackTopLifecycle() {
  const first = useRef<HTMLDivElement>(null),
    second = useRef<HTMLDivElement>(null);
  const retained = useRef<BackTopInstance | null>(null);
  const [active, setActive] = useState(true),
    [alternate, setAlternate] = useState(false);
  function lower() {
    if (first.current) first.current.scrollTop = 300;
    if (second.current) second.current.scrollTop = 300;
  }
  return (
    <div style={{ position: "relative" }}>
      <CButton onClick={lower}>Scroll down</CButton>
      <CButton onClick={() => setAlternate((v) => !v)}>Switch target</CButton>
      <CButton onClick={() => setActive((v) => !v)}>
        Activate
      </CButton>
      <CButton onClick={() => retained.current?.scrollToTop()}>
        Retained command
      </CButton>
      <p>
        Start an animation, switch or deactivate before completion. Old work
        must not resume.
      </p>
      <div ref={first} style={{ height: 100, overflow: "auto" }}>
        <div style={{ height: 500 }}>Target A</div>
      </div>
      <div ref={second} style={{ height: 100, overflow: "auto" }}>
        <div style={{ height: 500 }}>Target B</div>
      </div>
      <Activity mode={active ? "visible" : "hidden"}>
        <CBackTop
          ref={(instance) => {
            if (instance) retained.current = instance;
          }}
          targetContainer={() => (alternate ? second : first).current}
          popupContainer={false}
          duration={1000}
          easing="linear"
          aria-label="Back to top"
        />
      </Activity>
    </div>
  );
}
