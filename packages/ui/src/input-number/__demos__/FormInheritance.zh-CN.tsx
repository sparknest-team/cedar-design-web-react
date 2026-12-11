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
        表单禁用
      </CCheckbox>
      <CCheckbox
        checked={readonly}
        onValueChange={(next) => setReadonly(next === true)}
      >
        表单只读
      </CCheckbox>
      <CForm model={model} disabled={disabled} readOnly={readonly} size="lg">
        <CFormItem field="quantity" label="继承状态">
          <CInputNumber
            value={model.quantity}
            onValueChange={setQuantity}
            clearable
          />
        </CFormItem>
        <CFormItem field="editable" label="显式覆盖">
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
