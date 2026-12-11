import type { PropsWithChildren } from "react";
import Notification from "@cedar-design/ui-react/notification";
import "@cedar-design/ui-react/notification/style";

function ReportNotificationTheme({ children }: PropsWithChildren) {
  return (
    <CThemeProvider styleVars={{ "--c-notification-z-index": "5000" }}>
      {children}
    </CThemeProvider>
  );
}

export default function NotificationLayer() {
  return (
    <button type="button" onClick={() => Notification.success({
      id: "notification-layer-preview",
      position: "bottom-right",
      contextWrapper: ReportNotificationTheme,
      title: "导出已完成",
      content: "可在报表列表查看导出的文件。",
      closable: true,
      closeButtonAriaLabel: "关闭报表通知",
    })}>
      显示自定义层级通知
    </button>
  );
}
