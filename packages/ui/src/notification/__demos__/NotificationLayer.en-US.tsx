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
      title: "Export complete",
      content: "Find the exported file in the report list.",
      closable: true,
      closeButtonAriaLabel: "Close report notification",
    })}>
      Show notification with custom stacking
    </button>
  );
}
