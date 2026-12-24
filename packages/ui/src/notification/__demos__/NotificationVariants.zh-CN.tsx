import { useEffect, useRef, useState } from "react";
import Notification, {
  notificationStatuses,
  type NotificationStatus,
  type NotificationVariant,
} from "@cedar-design/ui-react/notification";
import "@cedar-design/ui-react/notification/style";

const variants: readonly NotificationVariant[] = ["default", "standard", "text", "outline", "tonal"];

export default function NotificationVariants() {
  const [status, setStatus] = useState<NotificationStatus>("default");
  const [variant, setVariant] = useState<NotificationVariant>("standard");
  const handle = useRef<ReturnType<typeof Notification.info> | undefined>(undefined);
  useEffect(() => () => handle.current?.close(), []);

  function showNotification() {
    const method = status === "danger" ? "error" : status;
    handle.current = Notification[method]({
      id: "appearance",
      variant,
      title: "文件同步",
      content: "查看本次同步详情。",
      closable: true,
      closeButtonAriaLabel: "关闭通知",
    });
  }

  return (
    <CSpace direction="column">
      <CFormItem label="状态">
        <CRadioGroup
          aria-label="状态"
          value={status}
          options={notificationStatuses.map((value) => ({ label: value, value }))}
          onValueChange={(next) => setStatus(next as NotificationStatus)}
        />
      </CFormItem>
      <CFormItem label="变体">
        <CRadioGroup
          aria-label="变体"
          value={variant}
          options={variants.map((value) => ({ label: value, value }))}
          onValueChange={(next) => setVariant(next as NotificationVariant)}
        />
      </CFormItem>
      <CButton onClick={showNotification}>显示通知</CButton>
    </CSpace>
  );
}
