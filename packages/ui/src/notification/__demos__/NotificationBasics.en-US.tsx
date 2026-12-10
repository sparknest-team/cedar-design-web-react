import { useEffect, useId, useRef } from "react";
import Notification from "@cedar-design/ui-react/notification";
import "@cedar-design/ui-react/notification/style";

export default function NotificationBasics() {
  const id = useId();
  const current = useRef<ReturnType<typeof Notification.info> | undefined>(undefined);
  useEffect(() => () => current.current?.close(), []);
  return (
    <button type="button" onClick={() => {
      current.current = Notification.info({
        id, duration: 0, title: "Delivery notice",
        content: "The driver arrives on Friday.",
        closable: true, closeButtonAriaLabel: "Dismiss delivery notice",
        footer: <button type="button" onClick={() => current.current?.close()}>Understood</button>,
      });
    }}>Show delivery notice</button>
  );
}
