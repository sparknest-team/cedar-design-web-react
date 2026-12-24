import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["default", "text", "outline", "tonal"] as const;
const items = [
  { status: "default", icon: <CIconPlus />, label: "Add" },
  { status: "primary", icon: <CIconReply />, label: "Reply" },
  { status: "info", icon: <CIconInfoCircle />, label: "Info" },
  { status: "success", icon: <CIconCheck />, label: "Confirm" },
  { status: "warning", icon: <CIconDelete />, label: "Delete" },
  { status: "danger", icon: <CIconClose />, label: "Close" },
] as const;

export default function ButtonIcons() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("tonal");

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical" size="sm">
        <CFormItem label="Variant" field="variant">
          <CRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="Icon button variant"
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
            aria-label="Icon button size"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </CFormItem>
      </CForm>
      {(["icon", "inline", "stacked"] as const).map((layout) => (
        <CSpace key={layout} direction="column" size={8}>
          <span>
            {layout === "icon"
              ? "Icon only"
              : layout === "inline"
                ? "Icon and text"
                : "Stacked"}
          </span>
          <CSpace wrap>
            {items.map((item) => (
              <CButton
                key={item.status}
                status={item.status}
                variant={variant}
                size={size}
                stacked={layout === "stacked"}
                shape={layout === "icon" ? "circle" : undefined}
                aria-label={item.label}
                icon={item.icon}
              >
                {layout === "icon" ? undefined : item.label}
              </CButton>
            ))}
          </CSpace>
        </CSpace>
      ))}
    </CSpace>
  );
}
