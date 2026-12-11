import { useId, useRef, useState } from "react";

export default function OverlayContent() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const panel = useId();
  return (
    <section>
      <button type="button" ref={opener} aria-expanded={open} aria-controls={open ? panel : undefined}
        onClick={() => setOpen(true)}>Edit dispatch draft</button>
      <COverlay open={open} onOpenChange={setOpen} unmountOnClose={false}
        onOpened={() => field.current?.focus()} onClosed={() => opener.current?.focus()}>
        <div id={panel} role="group" aria-label="Dispatch draft"
          style={{ padding: 16, background: "Canvas", color: "CanvasText", width: "min(84vw, 24rem)" }}>
          <label>Dispatch note <input ref={field} /></label>
          <button type="button" onClick={() => setOpen(false)}>Keep draft and close</button>
        </div>
      </COverlay>
    </section>
  );
}
