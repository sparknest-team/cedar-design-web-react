# Alert

用 status 表达消息状态，variant 控制外观。示例在通知开关改变时更新提示内容；closable 允许用户关闭提示。

```tsx
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import { useState } from "react";

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(true);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CTag checkable value={enabled} onChange={setEnabled} status="info">通知</CTag>
      <CAlert variant={enabled ? "default" : "text"} title="偏好设置" status={enabled ? "success" : "info"} closable>
        {enabled ? "已开启通知。" : "已关闭通知。"}
      </CAlert>
    </CConfigProvider>
  );
}
```

启用 `closable` 后，点击关闭控件或在控件上按 Enter、空格会触发 `onClose`。如需在提示移除后恢复焦点，请使用 `onClosed`。

通过 `variant` 选择外观。默认值 `standard` 使用浅色背景和描边，`default` 为实色填充，`text` 为状态色文字，`outline` 为描边，`tonal` 为浅色填充。

选择一个状态可对比五种外观，也可以固定一种外观，对比五种状态。 [提示外观](__demos__/AlertAppearanceDemo.zh-CN.tsx)
