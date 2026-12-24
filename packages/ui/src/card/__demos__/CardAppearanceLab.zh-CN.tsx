import { useState } from "react";
import type { CardSize, CardVariant } from "@cedar-design/ui-react/card";

const compareFields = [
  { name: "variant", values: ["default", "outline", "tonal"] },
  { name: "size", values: ["xs", "sm", "md", "lg", "xl"] },
  { name: "elevation", values: [0, 2, 6] },
] as const;

type CompareAxis = (typeof compareFields)[number]["name"];

export default function CardAppearanceLab() {
  const [variant, setVariant] = useState<CardVariant>("default");
  const [size, setSize] = useState<CardSize>("md");
  const [elevation, setElevation] = useState<number>(2);
  const [compareAxis, setCompareAxis] = useState<CompareAxis>("variant");

  const comparedOptions = compareFields.find(field => field.name === compareAxis)?.values ?? [];
  const appearance = { variant, size, elevation };

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="variant">
          <CRadioGroup
            value={variant}
            aria-label="variant"
            options={[
              { label: "default", value: "default" },
              { label: "outline", value: "outline" },
              { label: "tonal", value: "tonal" },
            ]}
            variant="enclosed"
            size="sm"
            onValueChange={next => {
              if (next === "default" || next === "outline" || next === "tonal") setVariant(next);
            }}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="size">
          <CRadioGroup
            value={size}
            aria-label="size"
            options={[
              { label: "xs", value: "xs" },
              { label: "sm", value: "sm" },
              { label: "md", value: "md" },
              { label: "lg", value: "lg" },
              { label: "xl", value: "xl" },
            ]}
            variant="enclosed"
            size="sm"
            onValueChange={next => {
              if (next === "xs" || next === "sm" || next === "md" || next === "lg" || next === "xl") setSize(next);
            }}
          />
        </CFormItem>
        <CFormItem label="elevation">
          <CRadioGroup
            value={elevation}
            aria-label="elevation"
            options={[
              { label: "0", value: 0 },
              { label: "2", value: 2 },
              { label: "6", value: 6 },
            ]}
            onValueChange={next => {
              if (typeof next === "number") setElevation(next);
            }}
          />
        </CFormItem>
      </CForm>
      <p style={{ margin: 0 }}>
        选择一个对比维度；其他配置和内容保持一致。输入类示例共享同一个值，便于比较外观。
      </p>
      <CRadioGroup
        value={compareAxis}
        aria-label="对比配置"
        options={compareFields.map(field => ({
          label: field.name,
          value: field.name,
        }))}
        onValueChange={next => {
          if (next === "variant" || next === "size" || next === "elevation") setCompareAxis(next);
        }}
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
        {comparedOptions.map(sample => (
          <section key={String(sample)} style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 8px" }}>
              <code>
                {compareAxis}={String(sample)}
              </code>
            </p>
            <CCard
              title="项目概览"
              description="同步团队最新进展。"
              {...appearance}
              {...{ [compareAxis]: sample }}
            />
          </section>
        ))}
      </div>
    </CSpace>
  );
}
