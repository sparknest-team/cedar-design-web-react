import { useState } from "react";

const variants = ["outline", "filled", "standard"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

const axisOptions = [
  { value: "variant", label: "变体" },
  { value: "size", label: "尺寸" },
];
const sizeOptions = sizes.map((item) => ({ value: item, label: item }));
const variantOptions = variants.map((item) => ({ value: item, label: item }));

export default function CompareCodeDimensions() {
  const [axis, setAxis] = useState<"variant" | "size">("variant");
  const [size, setSize] = useState<(typeof sizes)[number]>("sm");
  const [variant, setVariant] = useState<(typeof variants)[number]>("outline");
  const [value, setValue] = useState<string | null>("1234");

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap align="center" size={12}>
        <CSpace align="center" size={6}>
          <span>对照维度</span>
          <CSelect
            aria-label="对照维度"
            value={axis}
            options={axisOptions}
            clearable={false}
            style={{ width: 110 }}
            onValueChange={(next) => setAxis(next === "size" ? "size" : "variant")}
          />
        </CSpace>
        {axis === "variant" ? (
          <CSpace align="center" size={6}>
            <span>固定尺寸</span>
            <CSelect
              aria-label="固定尺寸"
              value={size}
              options={sizeOptions}
              clearable={false}
              style={{ width: 100 }}
              onValueChange={(next) => {
                if (typeof next === "string") setSize(next as typeof size);
              }}
            />
          </CSpace>
        ) : (
          <CSpace align="center" size={6}>
            <span>固定变体</span>
            <CSelect
              aria-label="固定变体"
              value={variant}
              options={variantOptions}
              clearable={false}
              style={{ width: 120 }}
              onValueChange={(next) => {
                if (typeof next === "string") setVariant(next as typeof variant);
              }}
            />
          </CSpace>
        )}
      </CSpace>
      <div style={{ display: "grid", gap: 8 }}>
        {(axis === "variant"
          ? variants.map((item) => ({ name: item, size, variant: item }))
          : sizes.map((item) => ({ name: item, size: item, variant }))
        ).map((sample) => (
          <CVerificationCode
            key={sample.name}
            aria-label={sample.name}
            align="start"
            length={4}
            size={sample.size}
            variant={sample.variant}
            value={value}
            onValueChange={setValue}
          />
        ))}
      </div>
    </CSpace>
  );
}
