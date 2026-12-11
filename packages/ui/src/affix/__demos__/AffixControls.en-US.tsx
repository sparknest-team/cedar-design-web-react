import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { AffixInstance } from "@cedar-design/ui-react/affix";

export default function AffixControls() {
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const affix = useRef<AffixInstance>(null);
  const [disabled, setDisabled] = useState(false);
  const [cssMode, setCssMode] = useState(false);
  const [height, setHeight] = useState(40);
  const [updates, setUpdates] = useState(0);

  async function changeLayout() {
    flushSync(() => setHeight(previous => previous === 40 ? 100 : 40));
    await affix.current?.updatePosition();
    setUpdates(previous => previous + 1);
  }

  return (
    <>
      <CSpace wrap size="12px" style={{ marginBottom: 12 }}>
        <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disabled</CCheckbox>
        <CCheckbox checked={cssMode} onValueChange={next => setCssMode(next === true)}>CSS sticky</CCheckbox>
        <CButton onClick={changeLayout}>Change layout and update position</CButton>
      </CSpace>
      <p aria-live="polite">Position updates: {updates}</p>
      <div ref={setTarget} role="region" tabIndex={0} aria-label="Scrollable example" style={{ height: 200, overflow: "auto", border: "1px solid currentColor" }}>
        <div style={{ minHeight: 600, padding: 16 }}>
          <div style={{ height }} />
          <CAffix ref={affix} target={target ?? undefined} disabled={disabled} cssMode={cssMode} offsetTop={12} zIndex={2}>
            <CButton status="primary">Scroll to pin</CButton>
          </CAffix>
        </div>
      </div>
    </>
  );
}
