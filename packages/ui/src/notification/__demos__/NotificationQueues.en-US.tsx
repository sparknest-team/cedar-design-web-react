import { useEffect, useId, useRef, useState } from "react";
import Notification from "@cedar-design/ui-react/notification";
import "@cedar-design/ui-react/notification/style";

export default function NotificationQueues() {
  const job = useId();
  const right = useRef<ReturnType<typeof Notification.info> | null>(null);
  const left = useRef<ReturnType<typeof Notification.info> | null>(null);
  const [dismissals, setDismissals] = useState(0);
  const dismissed = () => setDismissals(count => count + 1);

  useEffect(() => () => { right.current?.close(); left.current?.close(); }, []);

  function open() {
    right.current = Notification.info({ id: job, position: "top-right", content: "Checking shipment batch", duration: 0, onClose: dismissed });
    left.current = Notification.info({ id: job, position: "bottom-left", content: "Keep the bottom-left queue", duration: 0, onClose: dismissed });
  }

  function replaceRight() {
    Notification.clear("top-right");
    right.current = Notification.success({
      id: job, position: "top-right", content: "New shipment notification added", duration: 0, onClose: dismissed,
      closable: true, closeButtonAriaLabel: "Dismiss top-right notification",
    });
  }

  return (
    <section aria-label="Positioned notification queues">
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={open}>Open notifications in both corners</CButton>
        <CButton size="sm" onClick={replaceRight}>Clear and replace top-right notification</CButton>
        <CButton size="sm" onClick={() => Notification.remove(job)}>Remove both notifications by ID</CButton>
      </CSpace>
      <p role="status">Close callbacks {dismissals}</p>
    </section>
  );
}
