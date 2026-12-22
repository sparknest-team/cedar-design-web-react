import { useRef, useState } from "react";
import type { ButtonInstance } from "@cedar-design/ui-react/button";

export default function OverlayClick() {
  const [open, setOpen] = useState(false);
  const [closable, setClosable] = useState(false);
  const [clicks, setClicks] = useState(0);
  const opener = useRef<ButtonInstance>(null);
  return (
    <section>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={closable} onValueChange={checked => setClosable(checked === true)}>Close on backdrop click</CCheckbox>
        <CButton size="sm" ref={opener} aria-expanded={open} onClick={() => setOpen(true)}>
          Open delivery backdrop
        </CButton>
      </CSpace>
      <COverlay open={open} onOpenChange={setOpen} overlayClosable={closable}
        onClick={() => setClicks(value => value + 1)} onClosed={() => opener.current?.focus()}>
        <div role="group" aria-label="Delivery reminder"
          style={{ padding: 16, background: "Canvas", color: "CanvasText" }}>
          <p>Delivery information has been updated.</p>
          <CButton size="sm" autoFocus onClick={() => setOpen(false)}>Close delivery backdrop</CButton>
        </div>
      </COverlay>
      <output aria-live="polite">Backdrop clicks {clicks}</output>
    </section>
  );
}
