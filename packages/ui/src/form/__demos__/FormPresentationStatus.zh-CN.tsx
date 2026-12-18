import { useState } from "react";
import type { FormItemValidateStatus } from "@cedar-design/ui-react/form";

const statuses: FormItemValidateStatus[] = ["success", "warning", "danger", "validating"];

export default function FormPresentationStatus() {
  const [status, setStatus] = useState<FormItemValidateStatus>("warning");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <CSpace wrap>
        {statuses.map(item => (
          <CButton key={item} onClick={() => setStatus(item)}>
            {item}
          </CButton>
        ))}
      </CSpace>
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
