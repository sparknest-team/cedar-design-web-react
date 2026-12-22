import { useEffect, useId, useRef, useState } from "react";
import Notification from "@cedar-design/ui-react/notification";
import "@cedar-design/ui-react/notification/style";

export default function NotificationTiming() {
  const id = useId();
  const current = useRef<ReturnType<typeof Notification.info> | undefined>(undefined);
  const [events, setEvents] = useState<string[]>([]);
  const active = useRef(false);
  useEffect(() => {
    active.current = true;
    return () => { active.current = false; current.current?.close(); };
  }, []);
  const common = {
    closable: true,
    closeButtonAriaLabel: "关闭计时通知",
    onClose: async () => {
      await Promise.resolve();
      if (active.current) setEvents(values => [...values, "已记录关闭"]);
    },
  };
  return (
    <section>
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={() => {
          setEvents([]);
          current.current = Notification.info({ id, duration: 4000, ...common, content: "正在生成报告" });
        }}>显示四秒通知</CButton>
        <CButton size="sm" onClick={() => {
          current.current = Notification.success({ id, ...common, content: "报告生成完成" });
        }}>更新内容</CButton>
        <CButton size="sm" onClick={() => {
          current.current = Notification.success({ id, duration: 4000, ...common, content: "已重置四秒" });
        }}>重置停留时间</CButton>
      </CSpace>
      <output aria-live="polite">{events.join(" → ")}</output>
    </section>
  );
}
