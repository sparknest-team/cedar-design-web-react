import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

const statuses = [
  "default",
  "primary",
  "secondary",
  "tertiary",
  "info",
  "success",
  "warning",
  "danger",
] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
type Status = (typeof statuses)[number];
type Size = (typeof sizes)[number];
type CompareAxis = "status" | "size";

export default function SplitButtonAppearance() {
  const [status, setStatus] = useState<Status>("default");
  const [size, setSize] = useState<Size>("md");
  const [compareAxis, setCompareAxis] = useState<CompareAxis>("status");

  const publish = () => {
    Message.info("Published");
  };
  const handleSelect = (_value: unknown, option: { label?: unknown }) => {
    Message.info(String(option.label));
  };

  const comparedValues: readonly string[] =
    compareAxis === "status" ? statuses : sizes;

  return (
    <CSpace direction="column" align="flex-start" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="status">
          <CSelect
            value={status}
            clearable={false}
            options={statuses.map((item) => ({ label: item, value: item }))}
            aria-label="status"
            onValueChange={(next) => {
              const selected = statuses.find((item) => item === next);
              if (selected) setStatus(selected);
            }}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="size">
          <CRadioGroup
            value={size}
            aria-label="size"
            options={sizes.map((item) => ({ label: item, value: item }))}
            variant="enclosed"
            size="sm"
            onValueChange={(next) => {
              const selected = sizes.find((item) => item === next);
              if (selected) setSize(selected);
            }}
          />
        </CFormItem>
      </CForm>
      <p className="demo-config-comparison-hint">
        Compare one dimension while keeping the other settings and content
        identical. Input specimens share the same value.
      </p>
      <CRadioGroup
        value={compareAxis}
        aria-label="Compare configuration"
        options={[
          { label: "status", value: "status" },
          { label: "size", value: "size" },
        ]}
        onValueChange={(next) => {
          if (next === "status" || next === "size") setCompareAxis(next);
        }}
      />
      <div
        className="demo-config-comparison"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
          gap: 20,
          minWidth: 0,
          maxWidth: "100%",
          width: "100%",
        }}
      >
        {comparedValues.map((sample) => (
          <section key={sample} style={{ minWidth: 0 }}>
            <p style={{ margin: "0 0 8px" }}>
              <code>
                {compareAxis}={sample}
              </code>
            </p>
            <CSplitButton
              placement="bottom-end"
              status={compareAxis === "status" ? (sample as Status) : status}
              size={compareAxis === "size" ? (sample as Size) : size}
              onClick={publish}
              onSelect={handleSelect}
              content={
                <>
                  <CMenuOption label="Save draft" value="draft" />
                  <CMenuOption label="Save and publish" value="publish" />
                  <CMenuOption label="Unavailable" value="restricted" disabled />
                </>
              }
            >
              Publish
            </CSplitButton>
          </section>
        ))}
      </div>
    </CSpace>
  );
}
