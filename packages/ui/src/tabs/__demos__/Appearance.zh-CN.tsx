import { useState } from "react";
import type { TabsVariant } from "@cedar-design/ui-react/tabs";

const variants: TabsVariant[] = ["line", "card", "outline", "plain", "capsule", "enclosed"];
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
type TabsSize = (typeof sizes)[number];

export default function Appearance() {
  const [variant, setVariant] = useState<TabsVariant>("line");
  const [size, setSize] = useState<TabsSize>("md");
  const [axis, setAxis] = useState<"variant" | "size">("variant");

  const samples =
    axis === "variant"
      ? variants.map((sample) => ({ label: sample, variant: sample, size }))
      : sizes.map((sample) => ({ label: sample, variant, size: sample }));

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="variant">
          <CSelect
            value={variant}
            clearable={false}
            options={variants.map((value) => ({ label: value, value }))}
            aria-label="variant"
            onValueChange={(value) => setVariant(value as TabsVariant)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="size">
          <CRadioGroup
            value={size}
            aria-label="size"
            options={sizes.map((value) => ({ label: value, value }))}
            variant="enclosed"
            size="sm"
            onValueChange={(value) => setSize(value as TabsSize)}
          />
        </CFormItem>
      </CForm>
      <p>选择一个对比维度；其他配置和内容保持一致。输入类示例共享同一个值，便于比较外观。</p>
      <CRadioGroup
        value={axis}
        aria-label="对比配置"
        options={[
          { label: "variant", value: "variant" },
          { label: "size", value: "size" },
        ]}
        onValueChange={(value) => setAxis(value as "variant" | "size")}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 20,
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        {samples.map((sample) => (
          <section key={axis + sample.label} style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 8px" }}>
              <code>{`${axis}=${sample.label}`}</code>
            </p>
            <CTabs defaultValue="overview" variant={sample.variant} size={sample.size}>
              <CTabPane name="overview" title="概览">
                概览内容
              </CTabPane>
              <CTabPane name="details" title="详情">
                详情内容
              </CTabPane>
              <CTabPane name="settings" title="设置">
                设置内容
              </CTabPane>
            </CTabs>
          </section>
        ))}
      </div>
    </CSpace>
  );
}
