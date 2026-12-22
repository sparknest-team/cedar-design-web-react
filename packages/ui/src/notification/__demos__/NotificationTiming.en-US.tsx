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
    closeButtonAriaLabel: "Dismiss timed notification",
    onClose: async () => {
      await Promise.resolve();
      if (active.current) setEvents(values => [...values, "Dismissal recorded"]);
    },
  };
  return (
    <section>
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={() => {
          setEvents([]);
          current.current = Notification.info({ id, duration: 4000, ...common, content: "Generating report" });
        }}>Show four-second notification</CButton>
        <CButton size="sm" onClick={() => {
          current.current = Notification.success({ id, ...common, content: "Report generated" });
        }}>Update content</CButton>
        <CButton size="sm" onClick={() => {
          current.current = Notification.success({ id, duration: 4000, ...common, content: "Reset to four seconds" });
        }}>Reset duration</CButton>
      </CSpace>
      <output aria-live="polite">{events.join(" → ")}</output>
    </section>
  );
}
