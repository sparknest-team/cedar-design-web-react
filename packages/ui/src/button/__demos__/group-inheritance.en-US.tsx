import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonGroupInheritance() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [disabled, setDisabled] = useState(false);

  return (
    <CSpace direction="column" size={16} style={{ width: "100%" }}>
      <CForm layout="vertical" size="sm">
        <CFormItem label="Size" field="size">
          <CRadioGroup
            value={size}
            options={[...sizes]}
            variant="enclosed"
            aria-label="Button group size"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </CFormItem>
        <CFormItem label="State" field="disabled">
          <CCheckbox
            checked={disabled}
            onValueChange={(next) => setDisabled(next === true)}
          >
            Disable group
          </CCheckbox>
        </CFormItem>
      </CForm>
      <div style={{ maxWidth: "100%", overflowX: "auto" }}>
        <CButton.Group
          aria-label="Document actions"
          status="primary"
          size={size}
          disabled={disabled}
        >
          <CButton>Inherited</CButton>
          <CButton status="success">Status override</CButton>
          <CButton disabled={false}>Enabled override</CButton>
        </CButton.Group>
      </div>
    </CSpace>
  );
}
