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
      title: "File sync",
      content: "View the latest sync details.",
      closable: true,
      closeButtonAriaLabel: "Close notification",
    });
  }

  return (
    <CSpace direction="column">
      <CFormItem label="Status">
        <CRadioGroup
          aria-label="Status"
          value={status}
          options={notificationStatuses.map((value) => ({ label: value, value }))}
          onValueChange={(next) => setStatus(next as NotificationStatus)}
        />
      </CFormItem>
      <CFormItem label="Variant">
        <CRadioGroup
          aria-label="Variant"
          value={variant}
          options={variants.map((value) => ({ label: value, value }))}
          onValueChange={(next) => setVariant(next as NotificationVariant)}
        />
      </CFormItem>
      <CButton onClick={showNotification}>Show notification</CButton>
    </CSpace>
  );
}
