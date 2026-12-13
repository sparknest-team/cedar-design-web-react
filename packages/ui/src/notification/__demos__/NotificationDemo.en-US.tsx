import { useState } from "react";
import Notification, { type NotificationVariant } from "@cedar-design/ui-react/notification";
import "@cedar-design/ui-react/notification/style";

const methods = ["default", "info", "success", "warning", "error"] as const;
type NotificationMethod = (typeof methods)[number];
const variants = ["default", "standard", "text", "outline", "tonal"] as const;

export default function ReportExport() {
  const [method, setMethod] = useState<NotificationMethod>("default");
  const [variant, setVariant] = useState<NotificationVariant>("standard");
  const options = { id: "report-export", title: "Report export", closable: true,
    closeButtonAriaLabel: "Dismiss export notification", duration: 0 };
  return <section>
    <button type="button" onClick={() => Notification.default({ ...options, variant: "outline", content: "Preparing the report" })}>Start export</button>
    <button type="button" onClick={() => Notification.success({ ...options, variant: "standard", content: "The report is ready" })}>Finish export</button>
    <fieldset>
      <legend>Notification appearance</legend>
      <label>Method <select value={method} onChange={event => setMethod(event.target.value as NotificationMethod)}>
        {methods.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <label>Variant <select value={variant} onChange={event => setVariant(event.target.value as NotificationVariant)}>
        {variants.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <button type="button" onClick={() => Notification[method]({
        id: "sync-preview", variant, title: "File sync", content: "View the latest sync details.",
        closable: true, closeButtonAriaLabel: "Close notification",
      })}>Show notification</button>
    </fieldset>
  </section>;
}
