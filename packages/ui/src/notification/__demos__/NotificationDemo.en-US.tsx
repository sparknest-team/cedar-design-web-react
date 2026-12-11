import { useState } from "react";
import Notification, { type NotificationType, type NotificationVariant } from "@cedar-design/ui-react/notification";
import "@cedar-design/ui-react/notification/style";

const statuses = ["default", "info", "success", "warning", "error"] as const;
const variants = ["default", "standard", "text", "outline", "tonal"] as const;

export default function ReportExport() {
  const [status, setStatus] = useState<NotificationType>("default");
  const [variant, setVariant] = useState<NotificationVariant>("standard");
  const options = { id: "report-export", title: "Report export", closable: true,
    closeButtonAriaLabel: "Dismiss export notification", duration: 0 };
  return <section>
    <button type="button" onClick={() => Notification.default({ ...options, variant: "outline", content: "Preparing the report" })}>Start export</button>
    <button type="button" onClick={() => Notification.success({ ...options, variant: "standard", content: "The report is ready" })}>Finish export</button>
    <fieldset>
      <legend>Notification appearance</legend>
      <label>Status <select value={status} onChange={event => setStatus(event.target.value as NotificationType)}>
        {statuses.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <label>Variant <select value={variant} onChange={event => setVariant(event.target.value as NotificationVariant)}>
        {variants.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <button type="button" onClick={() => Notification[status]({
        id: "sync-preview", variant, title: "File sync", content: "View the latest sync details.",
        closable: true, closeButtonAriaLabel: "Close notification",
      })}>Show notification</button>
    </fieldset>
  </section>;
}
