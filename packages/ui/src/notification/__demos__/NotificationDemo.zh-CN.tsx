import { useState } from "react";
import Notification, { type NotificationVariant } from "@cedar-design/ui-react/notification";
import "@cedar-design/ui-react/notification/style";

const methods = ["default", "info", "success", "warning", "error"] as const;
type NotificationMethod = (typeof methods)[number];
const variants = ["default", "standard", "text", "outline", "tonal"] as const;

export default function ReportExport() {
  const [method, setMethod] = useState<NotificationMethod>("default");
  const [variant, setVariant] = useState<NotificationVariant>("standard");
  const options = { id: "report-export", title: "报表导出", closable: true,
    closeButtonAriaLabel: "关闭导出通知", duration: 0 };
  return <section>
    <button type="button" onClick={() => Notification.default({ ...options, variant: "outline", content: "正在准备报表" })}>开始导出</button>
    <button type="button" onClick={() => Notification.success({ ...options, variant: "standard", content: "报表已生成" })}>完成导出</button>
    <fieldset>
      <legend>通知外观</legend>
      <label>方法 <select value={method} onChange={event => setMethod(event.target.value as NotificationMethod)}>
        {methods.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <label>外观 <select value={variant} onChange={event => setVariant(event.target.value as NotificationVariant)}>
        {variants.map(value => <option key={value}>{value}</option>)}
      </select></label>
      <button type="button" onClick={() => Notification[method]({
        id: "sync-preview", variant, title: "文件同步", content: "查看最近一次同步的详情。",
        closable: true, closeButtonAriaLabel: "关闭通知",
      })}>显示通知</button>
    </fieldset>
  </section>;
}
