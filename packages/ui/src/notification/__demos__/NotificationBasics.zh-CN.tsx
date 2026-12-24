import Notification from "@cedar-design/ui-react/notification";
import "@cedar-design/ui-react/notification/style";

export default function NotificationBasics() {
  return (
    <CSpace>
      <CButton
        onClick={() =>
          Notification.info({
            title: "通知提醒",
            content: "这是一条通知提醒消息！",
            closable: true,
            closeButtonAriaLabel: "关闭通知",
          })
        }
      >
        打开通知
      </CButton>
    </CSpace>
  );
}
