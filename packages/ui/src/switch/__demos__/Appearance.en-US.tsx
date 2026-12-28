import { useState } from "react";

const variants = ["default", "outline", "tonal", "line"] as const;
const shapes = ["default", "rounded", "pill"] as const;
const sizes = ["sm", "md", "lg"] as const;
const statuses = ["default", "primary", "secondary", "tertiary", "info", "success", "warning", "danger"] as const;

export default function Appearance() {
  const [variant, setVariant] = useState<(typeof variants)[number]>("default");
  const [shape, setShape] = useState<(typeof shapes)[number]>("default");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [status, setStatus] = useState<(typeof statuses)[number]>("primary");
  const [axis, setAxis] = useState("variant");
  const [value, setValue] = useState(true);
  const samples =
    axis === "variant"
      ? variants.map((sample) => ({ label: sample, variant: sample, shape, size, status }))
      : axis === "shape"
      ? shapes.map((sample) => ({ label: sample, variant, shape: sample, size, status }))
      : axis === "size"
      ? sizes.map((sample) => ({ label: sample, variant, shape, size: sample, status }))
      : statuses.map((sample) => ({ label: sample, variant, shape, size, status: sample }));

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="variant">
          <CRadioGroup
            aria-label="variant"
            variant="enclosed"
            size="sm"
            options={[...variants]}
            value={variant}
            onValueChange={(next) => setVariant(next as typeof variant)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="shape">
          <CRadioGroup
            aria-label="shape"
            variant="enclosed"
            size="sm"
            options={[...shapes]}
            value={shape}
            onValueChange={(next) => setShape(next as typeof shape)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="size">
          <CRadioGroup
            aria-label="size"
            variant="enclosed"
            size="sm"
            options={[...sizes]}
            value={size}
            onValueChange={(next) => setSize(next as typeof size)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="status">
          <CRadioGroup
            aria-label="status"
            variant="enclosed"
            size="sm"
            options={[...statuses]}
            value={status}
            onValueChange={(next) => setStatus(next as typeof status)}
          />
        </CFormItem>
      </CForm>
      <p>Compare one dimension while keeping the other settings and content identical. Input specimens share the same value.</p>
      <CRadioGroup
        aria-label="Compare configuration"
        options={["variant", "shape", "size", "status"]}
        value={axis}
        onValueChange={(next) => setAxis(String(next))}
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
          <section key={axis + sample.label} style={{ minWidth: 0, margin: 0 }}>
            <p style={{ margin: "0 0 8px", color: "inherit" }}>
              <code
                style={{
                  fontFamily:
                    'ui-monospace, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  fontSize: "0.875em",
                  padding: "3px 6px",
                  borderRadius: 4,
                  color: "var(--c-sys-color-action-primary)",
                }}
              >
                {`${axis}=${sample.label}`}
              </code>
            </p>
            <CSwitch
              aria-label={axis + "=" + sample.label}
              variant={sample.variant}
              shape={sample.shape}
              size={sample.size}
              status={sample.status}
              value={value}
              onValueChange={(next) => setValue(next === true)}
            />
          </section>
        ))}
      </div>
    </CSpace>
  );
}
