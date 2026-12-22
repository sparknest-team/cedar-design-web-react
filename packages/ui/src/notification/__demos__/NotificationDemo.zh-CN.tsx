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
  return <CSpace direction="column" size={12}>
    <CSpace wrap size={8}>
      <CButton size="sm" onClick={() => Notification.default({ ...options, variant: "outline", content: "正在准备报表" })}>开始导出</CButton>
      <CButton size="sm" onClick={() => Notification.success({ ...options, variant: "standard", content: "报表已生成" })}>完成导出</CButton>
    </CSpace>
    <fieldset>
      <legend>通知外观</legend>
      <CSpace direction="column" size={8}>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="方法"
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
          aria-label="外观"
          options={[...variants]}
          value={variant}
          onValueChange={next => {
            const found = variants.find(item => item === next);
            if (found) setVariant(found);
          }}
        />
        <div>
          <CButton size="sm" onClick={() => Notification[method]({
            id: "sync-preview", variant, title: "文件同步", content: "查看最近一次同步的详情。",
            closable: true, closeButtonAriaLabel: "关闭通知",
          })}>显示通知</CButton>
        </div>
      </CSpace>
    </fieldset>
  </CSpace>;
}
