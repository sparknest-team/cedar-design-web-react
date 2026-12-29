import type { CSSProperties } from "react";
import "@cedar-design/ui-react/style";

const bgItems: { cls: string; style: CSSProperties }[] = [
  {
    cls: "c-bg-body",
    style: {
      background: "var(--c-sys-color-surface-page)",
      color: "var(--c-sys-color-content-primary)",
    },
  },
  {
    cls: "c-bg-primary",
    style: { background: "var(--c-sys-color-action-primary)", color: "#fff" },
  },
  {
    cls: "c-bg-info",
    style: { background: "var(--c-sys-color-status-info)", color: "#fff" },
  },
  {
    cls: "c-bg-success",
    style: { background: "var(--c-sys-color-status-success)", color: "#fff" },
  },
  {
    cls: "c-bg-warning",
    style: { background: "var(--c-sys-color-status-warning)", color: "#fff" },
  },
  {
    cls: "c-bg-danger",
    style: { background: "var(--c-sys-color-status-danger)", color: "#fff" },
  },
  {
    cls: "c-bg-disabled",
    style: {
      background: "var(--c-sys-color-surface-disabled)",
      color: "var(--c-sys-color-content-primary)",
    },
  },
];

const textItems: { cls: string; style: CSSProperties }[] = [
  { cls: "c-text-primary", style: { color: "var(--c-sys-color-action-primary)" } },
  { cls: "c-text-info", style: { color: "var(--c-sys-color-status-info)" } },
  { cls: "c-text-success", style: { color: "var(--c-sys-color-status-success)" } },
  { cls: "c-text-warning", style: { color: "var(--c-sys-color-status-warning)" } },
  { cls: "c-text-danger", style: { color: "var(--c-sys-color-status-danger)" } },
  { cls: "c-text-disabled", style: { color: "var(--c-sys-color-content-disabled)" } },
];

const borderItems: { cls: string; style: CSSProperties }[] = [
  { cls: "c-border-primary", style: { borderColor: "var(--c-sys-color-action-primary)" } },
  { cls: "c-border-info", style: { borderColor: "var(--c-sys-color-status-info)" } },
  { cls: "c-border-success", style: { borderColor: "var(--c-sys-color-status-success)" } },
  { cls: "c-border-warning", style: { borderColor: "var(--c-sys-color-status-warning)" } },
  { cls: "c-border-danger", style: { borderColor: "var(--c-sys-color-status-danger)" } },
];

export default function AtomicColorsDemo() {
  return (
    <CSpace direction="column" block size="lg">
      <div>
        <div style={{ marginBottom: 8, color: "var(--c-sys-color-content-tertiary)" }}>Background c-bg-*</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {bgItems.map(item => (
            <div
              key={item.cls}
              style={{
                minWidth: 110,
                padding: "10px 12px",
                borderRadius: 4,
                border: "1px solid var(--c-sys-color-border-default)",
                fontSize: 12,
                textAlign: "center",
                ...item.style,
              }}
            >
              <code>{item.cls}</code>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{ marginBottom: 8, color: "var(--c-sys-color-content-tertiary)" }}>Text c-text-*</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
          {textItems.map(item => (
            <span key={item.cls} style={{ fontSize: 14, fontWeight: 500, ...item.style }}>
              {item.cls}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div style={{ marginBottom: 8, color: "var(--c-sys-color-content-tertiary)" }}>Border c-border-*</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {borderItems.map(item => (
            <div
              key={item.cls}
              style={{
                minWidth: 110,
                padding: "10px 12px",
                borderWidth: 2,
                borderStyle: "solid",
                borderRadius: 4,
                textAlign: "center",
                ...item.style,
              }}
            >
              <code>{item.cls}</code>
            </div>
          ))}
        </div>
      </div>
    </CSpace>
  );
}
