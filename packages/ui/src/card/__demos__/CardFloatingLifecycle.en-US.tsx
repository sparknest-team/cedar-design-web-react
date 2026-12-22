import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CardFloatingLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [floating, setFloating] = useState(false);
  const [ripple, setRipple] = useState(true);
  const [animate, setAnimate] = useState(true);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
          <CButton size="sm" onClick={() => setFloating(value => !value)}>Toggle floating</CButton>
          <CButton size="sm" onClick={() => setActive(value => !value)}>{active ? "Suspend card" : "Resume card"}</CButton>
          <CButton size="sm" onClick={() => setMounted(value => !value)}>{mounted ? "Unmount card" : "Mount card"}</CButton>
          <CCheckbox checked={ripple} onValueChange={checked => setRipple(checked === true)}>Wait for ripple</CCheckbox>
          <CCheckbox checked={animate} onValueChange={checked => setAnimate(checked === true)}>Animate</CCheckbox>
        </div>
        <div hidden={!active}>
          {mounted && <CCard title="Floating lifecycle" floating={active && floating} onFloatingChange={setFloating}
            ripple={ripple} floatingDuration={animate ? 250 : 0}
            floatingContent={
              <CSpace wrap align="center" size={8}>
                <span>Draft note</span>
                <CInput size="sm" aria-label="Draft note" defaultValue="Awaiting review" style={{ width: 160 }} />
                <CButton size="sm" onClick={() => setActive(false)}>Suspend card</CButton>
                <CButton size="sm" onClick={() => setMounted(false)}>Unmount card</CButton>
              </CSpace>
            }>
            Expand the card to inspect the draft and its focus.
          </CCard>}
        </div>
      </section>
    </CConfigProvider>
  );
}
