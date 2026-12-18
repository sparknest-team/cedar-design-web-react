import { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";

const depots = [
  { value: "north", label: "North depot" },
  { value: "south", label: "South depot" },
];

export default function ShadowTreeSelectDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [open, setOpen] = useState(false);
  const hint = useId();
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  return <section>
    <button type="button" onClick={() => setOpen(true)}>Open depot chooser</button>
    <p id={hint}>Search by depot name.</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <CForm layout="vertical">
        <CForm.Item label="Receiving depot" validateStatus="danger" help="Select a depot that can receive this order.">
          <CTreeSelect data={depots} multiple filterable needConfirm editMode="click"
            open={open} onOpenChange={setOpen} popupContainer={shadow.ownerDocument.body}
            aria-label="Receiving depot" aria-describedby={hint} />
        </CForm.Item>
      </CForm>, shadow,
    )}
  </section>;
}
