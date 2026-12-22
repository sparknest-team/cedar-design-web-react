import { useId, useRef, useState } from "react";
import type { ButtonInstance } from "@cedar-design/ui-react/button";

export default function OverlayContent() {
  const [open, setOpen] = useState(false);
  const opener = useRef<ButtonInstance>(null);
  const field = useRef<HTMLInputElement>(null);
  const panel = useId();
  return (
    <section>
      <CButton size="sm" ref={opener} aria-expanded={open} aria-controls={open ? panel : undefined}
        onClick={() => setOpen(true)}>Edit dispatch draft</CButton>
      <COverlay open={open} onOpenChange={setOpen} unmountOnClose={false}
        onOpened={() => field.current?.focus()} onClosed={() => opener.current?.focus()}>
        <div id={panel} role="group" aria-label="Dispatch draft"
          style={{ display: "grid", gap: 8, padding: 16, background: "Canvas", color: "CanvasText", width: "min(84vw, 24rem)" }}>
          <span>Dispatch note</span>
          <CInput ref={field} aria-label="Dispatch note" />
          <div>
            <CButton size="sm" onClick={() => setOpen(false)}>Keep draft and close</CButton>
          </div>
        </div>
      </COverlay>
    </section>
  );
}
