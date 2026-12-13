import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ButtonGroupInheritance() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [disabled, setDisabled] = useState(false);

  return (
    <CSpace direction="column" size={16} style={{ width: "100%" }}>
      <CForm layout="vertical" size="sm">
        <CFormItem label="尺寸" field="size">
          <CRadioGroup
            value={size}
            options={[...sizes]}
            variant="enclosed"
            aria-label="按钮组尺寸"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </CFormItem>
        <CFormItem label="状态" field="disabled">
          <CCheckbox
            checked={disabled}
            onValueChange={(next) => setDisabled(next === true)}
          >
            禁用按钮组
          </CCheckbox>
        </CFormItem>
      </CForm>
      <div style={{ maxWidth: "100%", overflowX: "auto" }}>
        <CButton.Group
          aria-label="文档操作"
          status="primary"
          size={size}
          disabled={disabled}
        >
          <CButton>继承设置</CButton>
          <CButton status="success">覆盖状态</CButton>
          <CButton disabled={false}>单独启用</CButton>
        </CButton.Group>
      </div>
    </CSpace>
  );
}
