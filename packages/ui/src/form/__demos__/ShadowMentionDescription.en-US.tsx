import { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";

export default function ShadowMentionDescription() {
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
          <CMention type="textarea" options={["alice", "bob"]} editMode="click"
            open={open} onOpenChange={setOpen} popupContainer={shadow.ownerDocument.body}
            aria-label="Reviewer" aria-describedby={hint} />
        </CForm.Item>
      </CForm>, shadow,
    )}
  </section>;
}
