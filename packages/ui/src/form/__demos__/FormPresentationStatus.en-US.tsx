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
        aria-label="Validation display state"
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
