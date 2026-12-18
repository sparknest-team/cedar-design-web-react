import { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";

export default function ShadowTransferDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [open, setOpen] = useState(false);
  const hint = useId();
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);
  return <section>
    <button type="button" onClick={() => setOpen(true)}>Open reviewer editor</button>
    <p id={hint}>Search by name.</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <CForm layout="vertical">
        <CForm.Item label="Reviewer" validateStatus="danger" help="Add a reviewer before sending the request.">
          <CTransfer showSearch data={[{ value: "alice", label: "Alice" }, { value: "bob", label: "Bob" }]} editMode="click"
            open={open} onOpenChange={setOpen} popupContainer={shadow.ownerDocument.body}
            aria-label="Reviewer" sourceSearchProps={{ "aria-describedby": hint }} />
        </CForm.Item>
      </CForm>, shadow,
    )}
  </section>;
}
