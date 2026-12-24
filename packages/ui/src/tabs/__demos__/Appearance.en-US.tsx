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
      <p>
        Compare one dimension while keeping the other settings and content identical. Input
        specimens share the same value.
      </p>
      <CRadioGroup
        value={axis}
        aria-label="Compare configuration"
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
              <CTabPane name="overview" title="Overview">
                Overview content
              </CTabPane>
              <CTabPane name="details" title="Details">
                Detail content
              </CTabPane>
              <CTabPane name="settings" title="Settings">
                Settings content
              </CTabPane>
            </CTabs>
          </section>
        ))}
      </div>
    </CSpace>
  );
}
