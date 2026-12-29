import "@cedar-design/ui-react/style";

export default function StyleUtilitiesDemo() {
  return (
    <div style={{ fontSize: 13 }}>
      <section>
        <div className="c-content-tertiary" style={{ marginBottom: 8, fontWeight: 600 }}>
          Content (Semantic text foregrounds)
        </div>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <span className="c-content-primary">c-content-primary</span>
          <span className="c-content-secondary">c-content-secondary</span>
          <span className="c-content-tertiary">c-content-tertiary</span>
          <span className="c-content-decorative">c-content-decorative</span>
        </div>
      </section>

      <section style={{ marginTop: 24 }}>
        <div className="c-content-tertiary" style={{ marginBottom: 8, fontWeight: 600 }}>
          Surface (Container surfaces)
        </div>
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          {(["c-surface-page", "c-surface-default", "c-surface-raised", "c-surface-muted"] as const).map(cls => (
            <div
              key={cls}
              className={cls}
              style={{
                minWidth: 96,
                padding: 8,
                textAlign: "center",
                borderRadius: 4,
                border: "1px solid var(--c-sys-color-border-default)",
              }}
            >
              {cls}
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 24 }}>
        <div className="c-content-tertiary" style={{ marginBottom: 8, fontWeight: 600 }}>
          Spacing (UnoCSS / Tailwind Preset)
        </div>
        <div
          className="c-fill-subtle"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-start",
            gap: 12,
            padding: 16,
            borderRadius: 6,
          }}
        >
          <div className="c-fill-default" style={{ display: "inline-block", marginTop: 16, paddingInline: 8, borderRadius: 4 }}>
            <div className="c-surface-default" style={{ minWidth: 96, padding: "0 8px", textAlign: "center", lineHeight: "32px", borderRadius: 2 }}>
              c-mt-16 c-px-8
            </div>
          </div>
          <div className="c-fill-default" style={{ display: "inline-block", marginInline: 16, paddingBlock: 8, borderRadius: 4 }}>
            <div className="c-surface-default" style={{ minWidth: 96, padding: "0 8px", textAlign: "center", lineHeight: "32px", borderRadius: 2 }}>
              c-mx-16 c-py-8
            </div>
          </div>
          <div className="c-fill-strong" style={{ display: "inline-block", padding: 24, borderRadius: 4 }}>
            <div className="c-surface-default" style={{ minWidth: 96, padding: "0 8px", textAlign: "center", lineHeight: "32px", borderRadius: 2 }}>
              c-p-24
            </div>
          </div>
        </div>
      </section>

      <section style={{ marginTop: 24 }}>
        <div className="c-content-tertiary" style={{ marginBottom: 8, fontWeight: 600 }}>
          Flex (UnoCSS / Tailwind Preset)
        </div>
        <div
          className="c-fill-subtle"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 16,
            borderRadius: 6,
          }}
        >
          <div className="c-surface-muted" style={{ minWidth: 64, padding: 8, textAlign: "center", borderRadius: 4 }}>
            start
          </div>
          <div className="c-fill-default" style={{ minWidth: 64, padding: 8, textAlign: "center", borderRadius: 4 }}>
            between
          </div>
          <div className="c-fill-strong" style={{ minWidth: 64, padding: 8, textAlign: "center", borderRadius: 4 }}>
            end
          </div>
        </div>
      </section>
    </div>
  );
}
