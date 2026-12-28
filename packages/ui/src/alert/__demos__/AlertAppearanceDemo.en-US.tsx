import { useState } from "react";

const choices = {
  variant: ["default", "standard", "text", "outline", "tonal"],
  status: ["default", "info", "success", "warning", "danger"],
} as const;

export default function AlertAppearanceDemo() {
  const [variant, setVariant] =
    useState<(typeof choices.variant)[number]>("tonal");
  const [status, setStatus] = useState<(typeof choices.status)[number]>("info");
  const [axis, setAxis] = useState<keyof typeof choices>("variant");
  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="variant">
          <CRadioGroup
            aria-label="variant"
            variant="enclosed"
            size="sm"
            options={["default", "text", "tonal", "outline", "standard"]}
            value={variant}
            onValueChange={(next) => setVariant(next as typeof variant)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="status">
          <CRadioGroup
            aria-label="status"
            variant="enclosed"
            size="sm"
            options={[...choices.status]}
            value={status}
            onValueChange={(next) => setStatus(next as typeof status)}
          />
        </CFormItem>
      </CForm>
      <p>
        Compare one dimension while keeping the other settings and content
        identical. Input specimens share the same value.
      </p>
      <CRadioGroup
        aria-label="Compare configuration"
        value={axis}
        options={Object.keys(choices)}
        onValueChange={(next) => setAxis(next as keyof typeof choices)}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 20,
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        {choices[axis].map((sample) => {
          const appearance = { variant, status, [axis]: sample };
          return (
            <section key={axis + sample} style={{ minWidth: 0 }}>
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
                  {`${axis}=${sample}`}
                </code>
              </p>
              <CAlert {...appearance}>This is an info alert.</CAlert>
            </section>
          );
        })}
      </div>
    </CSpace>
  );
}
