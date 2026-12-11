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
        id, duration: 0, title: "交付提醒",
        content: "司机将在周五到达。",
        closable: true, closeButtonAriaLabel: "关闭交付提醒",
        footer: <button type="button" onClick={() => current.current?.close()}>已知悉</button>,
      });
    }}>显示交付提醒</button>
  );
}
