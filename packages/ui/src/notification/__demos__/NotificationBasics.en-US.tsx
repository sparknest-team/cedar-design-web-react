import Notification from "@cedar-design/ui-react/notification";
import "@cedar-design/ui-react/notification/style";

export default function NotificationBasics() {
  return (
    <CSpace>
      <CButton
        onClick={() =>
          Notification.info({
            title: "Notification",
            content: "This is a notification!",
            closable: true,
            closeButtonAriaLabel: "Dismiss notification",
          })
        }
      >
        Open Notification
      </CButton>
    </CSpace>
  );
}
