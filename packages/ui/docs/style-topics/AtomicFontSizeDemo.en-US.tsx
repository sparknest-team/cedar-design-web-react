import "@cedar-design/ui-react/style";

const items = [
  { label: "xs / 10px", className: "c-text-xs", size: "var(--c-font-size-xs)" },
  { label: "sm / 12px", className: "c-text-sm", size: "var(--c-font-size-sm)" },
  { label: "md / 14px", className: "c-text-md", size: "var(--c-font-size-md)" },
  { label: "lg / 16px", className: "c-text-lg", size: "var(--c-font-size-lg)" },
] as const;

export default function AtomicFontSizeDemo() {
  return (
    <CSpace direction="column" block size="md">
      {items.map(item => (
        <div
          key={item.className}
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            gap: 8,
            color: "var(--c-sys-color-content-primary)",
            fontSize: item.size,
          }}
        >
          <code
            style={{
              fontSize: 12,
              padding: "2px 6px",
              borderRadius: 4,
              background: "var(--c-sys-color-fill-subtle)",
              color: "var(--c-sys-color-content-secondary)",
            }}
          >
            {item.className}
          </code>
          <span>Cedar Design — {item.label}</span>
        </div>
      ))}
    </CSpace>
  );
}
