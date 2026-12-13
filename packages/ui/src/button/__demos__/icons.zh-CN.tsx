import { useState } from "react";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const variants = ["default", "text", "outline", "tonal"] as const;
const items = [
  { status: "default", icon: <CIconPlus />, label: "添加" },
  { status: "primary", icon: <CIconReply />, label: "回复" },
  { status: "info", icon: <CIconInfoCircle />, label: "信息" },
  { status: "success", icon: <CIconCheck />, label: "确认" },
  { status: "warning", icon: <CIconDelete />, label: "删除" },
  { status: "danger", icon: <CIconClose />, label: "关闭" },
] as const;

export default function ButtonIcons() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [variant, setVariant] = useState<(typeof variants)[number]>("tonal");

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical" size="sm">
        <CFormItem label="变体" field="variant">
          <CRadioGroup
            value={variant}
            options={[...variants]}
            variant="enclosed"
            aria-label="图标按钮变体"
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
            aria-label="图标按钮尺寸"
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
              ? "纯图标"
              : layout === "inline"
                ? "横排图文"
                : "上下堆叠"}
          </span>
          <CSpace wrap>
            {items.map((item) => (
              <CButton
                key={item.status}
                status={item.status}
                variant={variant}
                size={size}
                stacked={layout === "stacked"}
                shape={layout === "icon" ? "circle" : "default"}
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
