import { useState } from "react";
import type { FormItemValidateStatus } from "@cedar-design/ui-react/form";

const statuses: FormItemValidateStatus[] = ["success", "warning", "danger", "validating"];
const statusOptions = statuses.map(item => ({ label: item, value: item }));

export default function FormPresentationStatus() {
  const [status, setStatus] = useState<FormItemValidateStatus>("warning");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="校验展示状态"
        options={statusOptions}
        value={status}
        onValueChange={next => {
          if (next === "success" || next === "warning" || next === "danger" || next === "validating") {
            setStatus(next);
          }
        }}
      />
      <CForm layout="vertical">
        <CFormItem
          label="展示状态"
          feedback
          validateStatus={status}
          help="显式状态只控制外观，不改变实际校验结果。"
        >
          <CInput placeholder="切换上方状态" />
        </CFormItem>
      </CForm>
    </div>
  );
}
