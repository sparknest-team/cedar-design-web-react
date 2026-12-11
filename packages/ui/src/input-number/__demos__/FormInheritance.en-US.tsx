import { useState } from "react";

export default function FormInheritance() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [quantity, setQuantity] = useState<number | null | undefined>(2);
  const [editable, setEditable] = useState<number | null | undefined>(3);
  const model = { quantity, editable };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <CCheckbox
        checked={disabled}
        onValueChange={(next) => setDisabled(next === true)}
      >
        Disable form
      </CCheckbox>
      <CCheckbox
        checked={readonly}
        onValueChange={(next) => setReadonly(next === true)}
      >
        Read-only form
      </CCheckbox>
      <CForm model={model} disabled={disabled} readOnly={readonly} size="lg">
        <CFormItem field="quantity" label="Inherited state">
          <CInputNumber
            value={model.quantity}
            onValueChange={setQuantity}
            clearable
          />
        </CFormItem>
        <CFormItem field="editable" label="Explicit override">
          <CInputNumber
            value={model.editable}
            onValueChange={setEditable}
            disabled={false}
            readOnly={false}
            size="sm"
          />
        </CFormItem>
      </CForm>
    </div>
  );
}
