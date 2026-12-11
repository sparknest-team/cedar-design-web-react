import { useRef, useState } from "react";

export default function OverlayClick() {
  const [open, setOpen] = useState(false);
  const [closable, setClosable] = useState(false);
  const [clicks, setClicks] = useState(0);
  const opener = useRef<HTMLButtonElement>(null);
  return (
    <section>
      <label><input type="checkbox" checked={closable} onChange={event => setClosable(event.target.checked)} /> Close on backdrop click</label>
      <button type="button" ref={opener} aria-expanded={open} onClick={() => setOpen(true)}>
        Open delivery backdrop
      </button>
      <COverlay open={open} onOpenChange={setOpen} overlayClosable={closable}
        onClick={() => setClicks(value => value + 1)} onClosed={() => opener.current?.focus()}>
        <div role="group" aria-label="Delivery reminder"
          style={{ padding: 16, background: "Canvas", color: "CanvasText" }}>
          <p>Delivery information has been updated.</p>
          <button type="button" autoFocus onClick={() => setOpen(false)}>Close delivery backdrop</button>
        </div>
      </COverlay>
      <output aria-live="polite">Backdrop clicks {clicks}</output>
    </section>
  );
}
