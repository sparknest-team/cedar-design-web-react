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
