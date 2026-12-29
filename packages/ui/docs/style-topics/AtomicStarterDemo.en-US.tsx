import "@cedar-design/ui-react/style";

export default function AtomicStarterDemo() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        maxWidth: 420,
        padding: 16,
        border: "1px solid var(--c-sys-color-border-default)",
        borderRadius: 8,
        background: "var(--c-sys-color-surface-page)",
      }}
    >
      <div
        style={{
          color: "var(--c-sys-color-action-primary)",
          fontSize: "var(--c-font-size-lg)",
          fontWeight: 600,
        }}
      >
        First standalone card
      </div>
      <div style={{ color: "var(--c-sys-color-content-tertiary)" }}>
        Combine utility classes to lay out the example.
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
          padding: 12,
          borderRadius: 6,
          background: "var(--c-sys-color-fill-subtle)",
        }}
      >
        <span style={{ color: "var(--c-sys-color-content-secondary)", fontFamily: "monospace", fontSize: 12 }}>
          c-flex c-items-center c-gap-8
        </span>
        <span style={{ color: "var(--c-sys-color-status-success)" }}>Success</span>
      </div>

      <CButton type="primary">c-bg-primary · hover:c-opacity-80</CButton>
    </div>
  );
}
