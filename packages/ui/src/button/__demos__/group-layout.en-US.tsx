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
        <CFormItem label="Variant" field="variant">
          <CRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="Button group variant"
            onValueChange={(next) => {
              const selected = variants.find((item) => item === next);
              if (selected) setVariant(selected);
            }}
          />
        </CFormItem>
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
        <CFormItem label="Mixed variants">
          <CCheckbox
            checked={mixed}
            onValueChange={(next) => setMixed(next === true)}
          >
            Text override in middle
          </CCheckbox>
        </CFormItem>
      </CForm>
      <CSpace wrap align="flex-start" size={24}>
        {[false, true].map((vertical) => (
          <CButton.Group
            key={String(vertical)}
            aria-label={
              vertical ? "Vertical page actions" : "Horizontal page actions"
            }
            vertical={vertical}
            variant={variant}
            size={size}
            status="primary"
          >
            <CButton>Prev</CButton>
            <CButton variant={mixed ? "text" : undefined}>Info</CButton>
            <CButton>Next</CButton>
          </CButton.Group>
        ))}
      </CSpace>
    </CSpace>
  );
}
