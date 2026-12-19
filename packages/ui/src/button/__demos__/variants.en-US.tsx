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
  { label: "White", value: "light", color: "#FFFFFF" },
  { label: "Light gray", value: "muted", color: "#F5F5F5" },
  { label: "Navy", value: "navy", color: "#17224B" },
  { label: "Dark gray", value: "dark", color: "#252525" },
];
export default function ButtonVariants() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("default");
  const [background, setBackground] = useState("light");
  const color = backgrounds.find((item) => item.value === background)?.color;
  return (
    <CSpace direction="column" block align="stretch" size={16}>
      <CForm layout="vertical" size="sm">
        <CFormItem label="Variant" field="variant">
          <CRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="Button variant"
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
            aria-label="Button size"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </CFormItem>
        <CFormItem label="Background" field="background">
          <CRadioGroup
            variant="enclosed"
            options={backgrounds}
            value={background}
            aria-label="Button background"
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
