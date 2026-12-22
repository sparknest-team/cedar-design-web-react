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
    right.current = Notification.info({ id: job, position: "top-right", content: "正在核对批次", duration: 0, onClose: dismissed });
    left.current = Notification.info({ id: job, position: "bottom-left", content: "保留左下角队列", duration: 0, onClose: dismissed });
  }

  function replaceRight() {
    Notification.clear("top-right");
    right.current = Notification.success({
      id: job, position: "top-right", content: "已放入新的批次通知", duration: 0, onClose: dismissed,
      closable: true, closeButtonAriaLabel: "关闭右上角通知",
    });
  }

  return (
    <section aria-label="分位置通知队列">
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={open}>打开两个角落的通知</CButton>
        <CButton size="sm" onClick={replaceRight}>清空并重建右上角通知</CButton>
        <CButton size="sm" onClick={() => Notification.remove(job)}>按 ID 移除两条通知</CButton>
      </CSpace>
      <p role="status">关闭回调次数 {dismissals}</p>
    </section>
  );
}
