import { useState } from "react";

const editModes = ["direct", "click", "dblclick"] as const;
const variants = ["filled", "outline", "standard"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const statuses = ["default", "primary", "secondary", "tertiary", "info", "success", "warning", "danger"] as const;

export default function DateRangeAppearance() {
  const [editMode, setEditMode] = useState<(typeof editModes)[number]>("direct");
  const [variant, setVariant] = useState<(typeof variants)[number]>("filled");
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [status, setStatus] = useState<(typeof statuses)[number]>("default");
  const [axis, setAxis] = useState("variant");
  const [value, setValue] = useState(["2026-10-23", "2026-10-25"]);
  const samples =
    axis === "editMode"
      ? editModes.map((sample) => ({ label: sample, editMode: sample, variant, size, status }))
      : axis === "variant"
      ? variants.map((sample) => ({ label: sample, editMode, variant: sample, size, status }))
      : axis === "size"
      ? sizes.map((sample) => ({ label: sample, editMode, variant, size: sample, status }))
      : statuses.map((sample) => ({ label: sample, editMode, variant, size, status: sample }));

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="editMode">
          <CRadioGroup
            aria-label="editMode"
            variant="enclosed"
            size="sm"
            options={[...editModes]}
            value={editMode}
            onValueChange={(next) => setEditMode(next as typeof editMode)}
          />
        </CFormItem>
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
      <p>
        Compare one dimension while keeping the other settings and content identical. Input specimens share the same
        value.
      </p>
      <CRadioGroup
        aria-label="Compare configuration"
        options={["variant", "size", "status", "editMode"]}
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
          <section key={axis + sample.label} style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 8px" }}>
              <code>{`${axis}=${sample.label}`}</code>
            </p>
            <CDateRange
              aria-label={axis + "=" + sample.label}
              editMode={sample.editMode}
              variant={sample.variant}
              size={sample.size}
              status={sample.status}
              valueFormat="YYYY-MM-DD"
              value={value}
              onValueChange={(next) =>
                setValue(Array.isArray(next) ? next.map((item) => (typeof item === "string" ? item : "")) : [])
              }
            />
          </section>
        ))}
      </div>
    </CSpace>
  );
}
