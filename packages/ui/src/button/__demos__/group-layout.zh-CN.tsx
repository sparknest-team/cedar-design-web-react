import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["default", "text", "outline", "tonal"] as const;

export default function ButtonGroupLayout() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("default");
  const [mixed, setMixed] = useState(false);

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical" size="sm">
        <CFormItem label="变体" field="variant">
          <CRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="按钮组变体"
            onValueChange={(next) => {
              const selected = variants.find((item) => item === next);
              if (selected) setVariant(selected);
            }}
          />
        </CFormItem>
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
        <CFormItem label="混合变体">
          <CCheckbox
            checked={mixed}
            onValueChange={(next) => setMixed(next === true)}
          >
            中间按钮使用文本变体
          </CCheckbox>
        </CFormItem>
      </CForm>
      <CSpace wrap align="flex-start" size={24}>
        {[false, true].map((vertical) => (
          <CButton.Group
            key={String(vertical)}
            aria-label={vertical ? "纵向翻页操作" : "横向翻页操作"}
            vertical={vertical}
            variant={variant}
            size={size}
            status="primary"
          >
            <CButton>上一页</CButton>
            <CButton variant={mixed ? "text" : undefined}>信息</CButton>
            <CButton>下一页</CButton>
          </CButton.Group>
        ))}
      </CSpace>
    </CSpace>
  );
}
