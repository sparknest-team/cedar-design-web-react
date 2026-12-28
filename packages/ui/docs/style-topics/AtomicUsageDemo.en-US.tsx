import "@cedar-design/ui-react/style";

export default function AtomicUsageDemo() {
  const title = "Replacement filters and accessories for the warehouse cooling system";
  return (
    <section aria-label="Compact delivery row">
      <div
        className="c-fill-subtle"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--c-sys-space-4)",
          padding: "var(--c-sys-space-4)",
          borderRadius: 6,
          maxWidth: 260,
        }}
      >
        <span
          className="c-content-primary"
          title={title}
          style={{
            flex: 1,
            minWidth: 0,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {title}
        </span>
        <span className="c-content-secondary" style={{ flexShrink: 0 }}>In transit</span>
      </div>
    </section>
  );
}
