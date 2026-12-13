import { useState } from "react";

const statuses = ["wait", "process", "finish", "error"] as const;
const sizes = ["sm", "md"] as const;

export default function StepsAppearance() {
  const [status, setStatus] = useState<(typeof statuses)[number]>("wait");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [axis, setAxis] = useState("status");
  const samples =
    axis === "status"
      ? statuses.map((sample) => ({ label: sample, status: sample, size }))
      : sizes.map((sample) => ({ label: sample, status, size: sample }));

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="status">
          <CRadioGroup
            aria-label="status"
            variant="enclosed"
            size="sm"
            options={[...statuses]}
            value={status}
            onValueChange={(value) => setStatus(value as typeof status)}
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
      </CForm>
      <p>
        Compare one dimension while keeping the other settings and content identical. Input
        specimens share the same value.
      </p>
      <CRadioGroup
        aria-label="Compare configuration"
        options={["status", "size"]}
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
                  backgroundColor: "rgba(142, 150, 170, 0.14)",
                  color: "inherit",
                }}
              >
                {`${axis}=${sample.label}`}
              </code>
            </p>
            <CSteps
              modelValue={2}

              status={sample.status}
              size={sample.size}
            >
              <CSteps.Step title="Succeeded" />
              <CSteps.Step title="Processing" />
              <CSteps.Step title="Pending" />
            </CSteps>
          </section>
        ))}
      </div>
    </CSpace>
  );
}
