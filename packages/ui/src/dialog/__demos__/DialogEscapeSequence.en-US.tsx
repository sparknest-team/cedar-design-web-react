import { useId, useState } from "react";

export default function DialogEscapeSequence() {
  const dialogId = useId();
  const [opening, setOpening] = useState(0);
  const [handled, setHandled] = useState(0);
  const [unhandled, setUnhandled] = useState(0);

  function run(panel: HTMLElement) {
    const dispatchEscape = () => panel.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
    );
    const firstAvailable = dispatchEscape();
    const secondAvailable = dispatchEscape();
    setUnhandled(Number(firstAvailable) + Number(secondAvailable));
  }

  return (
    <section>
      <CButton size="sm" onClick={() => {
        setHandled(0);
        setUnhandled(0);
        setOpening(value => value + 1);
      }}>Open shipment review</CButton>
      <p><output aria-label="Escape result">Handled: {handled}; available: {unhandled}</output></p>
      {opening > 0 && <CDialog key={opening} id={dialogId} title="Shipment review" defaultOpen
        footer={false} closable={false} onKeyEscape={() => setHandled(value => value + 1)}>
        <CButton size="sm" onClick={event => {
          const panel = event.currentTarget.ownerDocument.getElementById(dialogId);
          if (panel) run(panel);
        }}>Send two Escape events</CButton>
      </CDialog>}
    </section>
  );
}
