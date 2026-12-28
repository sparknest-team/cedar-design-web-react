import { useState } from "react";

const choices = {
  variant: ["default", "outline", "tonal"],
  status: [
    "default",
    "primary",
    "secondary",
    "tertiary",
    "info",
    "success",
    "warning",
    "danger",
  ],
  size: ["xs", "sm", "md", "lg", "xl"],
} as const;

export default function BadgeAppearance() {
  const [variant, setVariant] =
    useState<(typeof choices.variant)[number]>("default");
  const [status, setStatus] =
    useState<(typeof choices.status)[number]>("default");
  const [size, setSize] = useState<(typeof choices.size)[number]>("md");
  const [axis, setAxis] = useState<keyof typeof choices>("variant");
  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="variant">
          <CRadioGroup
            aria-label="variant"
            variant="enclosed"
            size="sm"
            options={[...choices.variant]}
            value={variant}
            onValueChange={(next) => setVariant(next as typeof variant)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="status">
          <CSelect
            aria-label="status"
            clearable={false}
            options={[...choices.status]}
            value={status}
            onValueChange={(next) => setStatus(next as typeof status)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="size">
          <CRadioGroup
            aria-label="size"
            variant="enclosed"
            size="sm"
            options={[...choices.size]}
            value={size}
            onValueChange={(next) => setSize(next as typeof size)}
          />
        </CFormItem>
      </CForm>
      <p>
        选择一个对比维度；其他配置和内容保持一致。输入类示例共享同一个值，便于比较外观。
      </p>
      <CRadioGroup
        aria-label="对比配置"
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
          const appearance = { variant, status, size, [axis]: sample };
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
              <CBadge content={1000} {...appearance} />
            </section>
          );
        })}
      </div>
    </CSpace>
  );
}
