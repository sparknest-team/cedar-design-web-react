import { useCallback, useState } from "react";
import { createPortal } from "react-dom";

const routes = [
  { value: "north", label: "North district" },
  { value: "east", label: "East district" },
];

export default function ShadowInputTagDescription() {
  const [root, setRoot] = useState<ShadowRoot | null>(null);
  const [open, setOpen] = useState(false);
  const attachRoot = useCallback((host: HTMLDivElement | null) => {
    if (host) setRoot(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  return (
    <section>
      <button type="button" onClick={() => setOpen(true)}>Open pickup routes</button>
      <div ref={attachRoot} />
      {root && createPortal(
        <CForm layout="vertical">
          <CForm.Item label="Pickup route" validateStatus="danger" help="Choose a route that serves the warehouse.">
            <CInputTag editMode="click" options={routes} open={open}
              onOpenChange={setOpen} popupContainer={root.ownerDocument.body} />
          </CForm.Item>
        </CForm>,
        root,
      )}
    </section>
  );
}
