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
  return <CSpace direction="column" size={12}>
    <CSpace wrap size={8}>
      <CButton size="sm" onClick={() => Notification.default({ ...options, variant: "outline", content: "Preparing the report" })}>Start export</CButton>
      <CButton size="sm" onClick={() => Notification.success({ ...options, variant: "standard", content: "The report is ready" })}>Finish export</CButton>
    </CSpace>
    <fieldset>
      <legend>Notification appearance</legend>
      <CSpace direction="column" size={8}>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Method"
          options={[...methods]}
          value={method}
          onValueChange={next => {
            const found = methods.find(item => item === next);
            if (found) setMethod(found);
          }}
        />
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Variant"
          options={[...variants]}
          value={variant}
          onValueChange={next => {
            const found = variants.find(item => item === next);
            if (found) setVariant(found);
          }}
        />
        <div>
          <CButton size="sm" onClick={() => Notification[method]({
            id: "sync-preview", variant, title: "File sync", content: "View the latest sync details.",
            closable: true, closeButtonAriaLabel: "Close notification",
          })}>Show notification</CButton>
        </div>
      </CSpace>
    </fieldset>
  </CSpace>;
}
