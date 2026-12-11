import "@cedar-design/ui-react/style";

export default function AtomicUsageDemo() {
  const title = "Replacement filters and accessories for the warehouse cooling system";
  return (
    <section aria-label="Compact delivery row">
      <div className="c-fill-1" style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--c-sys-space-4)",
        padding: "var(--c-sys-space-4)",
        maxWidth: 260,
      }}>
        <span className="c-text-1" title={title} style={{
          flex: 1,
          minWidth: 0,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}>{title}</span>
        <span className="c-text-2" style={{ flexShrink: 0 }}>In transit</span>
      </div>
    </section>
  );
}
