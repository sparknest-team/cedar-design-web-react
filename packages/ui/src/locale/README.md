# Locale

内置支持 `zh-CN`、`en-US`、`zh-TW`、`zh-HK`、`ja-JP`、`fa-IR` 六套语言包。推荐从 `@cedar-design/ui-react/locale/<lang>` 按需导入目标语言包并传给 `ConfigProvider` 的 `locale` 属性，未使用的语种不会打入产包。

```tsx
import cedarEnUS from "@cedar-design/ui-react/locale/en-US";
import { useState } from "react";

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CTag checkable value={enabled} onChange={setEnabled} status="info">通知</CTag>
      <CAlert variant={enabled ? "default" : "text"} title="偏好设置" status={enabled ? "success" : "info"} closable>
        {enabled ? "已开启通知。" : "已关闭通知。"}
      </CAlert>
    </CConfigProvider>
  );
}
```
