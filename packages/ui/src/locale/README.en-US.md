# Locale

Ships 6 built-in language packs (`zh-CN`, `en-US`, `zh-TW`, `zh-HK`, `ja-JP`, `fa-IR`). Import the target language pack on demand from `@cedar-design/ui-react/locale/<lang>` and pass it to `ConfigProvider` through `locale` so unused language packs are excluded from component bundles.

```tsx
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";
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
