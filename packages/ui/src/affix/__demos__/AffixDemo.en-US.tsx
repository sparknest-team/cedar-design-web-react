import { useState } from "react";

export default function AffixDemo() {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <p>Scroll inside the bordered area.</p>
      <div ref={setTarget} role="region" tabIndex={0} aria-label="Scrollable example" style={{ height: 200, overflow: "auto", border: "1px solid currentColor" }}>
        <div style={{ minHeight: 600, padding: 16 }}>
          <CAffix target={target ?? undefined}>
            <CButton status="primary">Basic usage</CButton>
          </CAffix>
        </div>
      </div>
    </>
  );
}
