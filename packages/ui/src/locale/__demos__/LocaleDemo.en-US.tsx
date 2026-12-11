import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { useState } from "react";

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CTag checkable value={enabled} onChange={setEnabled} status="info">Notifications</CTag>
      <CAlert variant={enabled ? "default" : "text"} title="Preferences" status={enabled ? "success" : "info"} closable>
        {enabled ? "Notifications are on." : "Notifications are off."}
      </CAlert>
    </CConfigProvider>
  );
}
