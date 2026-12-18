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
          label="Display state"
          feedback
          validateStatus={status}
          help="Explicit status changes the appearance independently of validation."
        >
          <CInput placeholder="Toggle the state above" />
        </CFormItem>
      </CForm>
    </div>
  );
}
