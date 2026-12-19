import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["default", "standard", "text", "outline", "tonal"] as const;
const statuses = [
  "default",
  "primary",
  "secondary",
  "tertiary",
  "info",
  "success",
  "warning",
  "danger",
] as const;
const backgrounds = [
  { label: "白色", value: "light", color: "#FFFFFF" },
  { label: "浅灰", value: "muted", color: "#F5F5F5" },
  { label: "深蓝", value: "navy", color: "#17224B" },
  { label: "深灰", value: "dark", color: "#252525" },
];
export default function ButtonVariants() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("default");
  const [background, setBackground] = useState("light");
  const color = backgrounds.find((item) => item.value === background)?.color;
  return (
    <CSpace direction="column" block align="stretch" size={16}>
      <CForm layout="vertical" size="sm">
        <CFormItem label="变体" field="variant">
          <CRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="按钮变体"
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
            aria-label="按钮尺寸"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </CFormItem>
        <CFormItem label="背景" field="background">
          <CRadioGroup
            variant="enclosed"
            options={backgrounds}
            value={background}
            aria-label="按钮背景"
            onValueChange={(next) => {
              if (typeof next === "string") setBackground(next);
            }}
          />
        </CFormItem>
      </CForm>
      <CCard
        className="button-variant-card"
        data-background={background}
        elevation={false}
        style={{ ["--c-card-background-color" as string]: color, backgroundColor: color }}
      >
        <CSpace wrap>
          {statuses.map((status) => (
            <CButton key={status} status={status} size={size} variant={variant}>
              {status}
            </CButton>
          ))}
        </CSpace>
      </CCard>
    </CSpace>
  );
}
