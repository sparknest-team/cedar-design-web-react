import { useState } from "react";

const variants = ["outline", "filled", "standard"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

const axisOptions = [
  { value: "variant", label: "Variant" },
  { value: "size", label: "Size" },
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
          <span>Compare by</span>
          <CSelect
            aria-label="Compare by"
            value={axis}
            options={axisOptions}
            clearable={false}
            style={{ width: 120 }}
            onValueChange={(next) => setAxis(next === "size" ? "size" : "variant")}
          />
        </CSpace>
        {axis === "variant" ? (
          <CSpace align="center" size={6}>
            <span>Fixed size</span>
            <CSelect
              aria-label="Fixed size"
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
            <span>Fixed variant</span>
            <CSelect
              aria-label="Fixed variant"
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
