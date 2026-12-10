# Locale

Import the language pack from the locale entry and pass it to ConfigProvider through locale. The alert uses this setting for the accessible name of its built-in close button.

```tsx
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
```
