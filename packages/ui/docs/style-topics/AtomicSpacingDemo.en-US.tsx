import type { CSSProperties } from "react";
import "@cedar-design/ui-react/style";

const rows: { code: string; style: CSSProperties }[] = [
  { code: "c-p-4 · 4px", style: { padding: 4 } },
  { code: "c-p-8 · 8px", style: { padding: 8 } },
  { code: "c-p-16 · 16px", style: { padding: 16 } },
  { code: "c-px-24 c-py-8 · 24px / 8px", style: { paddingInline: 24, paddingBlock: 8 } },
];

export default function AtomicSpacingDemo() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {rows.map(row => (
        <div
          key={row.code}
          className="style-atomic-spacing-row"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(210px, 1fr) 2fr",
            alignItems: "center",
            gap: 16,
          }}
        >
          <code>{row.code}</code>
          <div style={{ background: "var(--c-sys-color-fill-subtle)", borderRadius: 4 }}>
            <div
              style={{
                width: "fit-content",
                color: "#fff",
                background: "var(--c-sys-color-action-primary)",
                ...row.style,
              }}
            >
              Content
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
