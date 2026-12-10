const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const track = [{ value: 16 }, { value: 22, color: "#722ed1" }, { value: 28, color: "#0fc6c2" }];
const samples = [{ value: 24 }, { value: 18, color: "#722ed1" }, { value: 30, color: "#0fc6c2" }];
const items = [
  { label: "Documentation", value: 20 },
  { label: "Test", value: 35 },
];

const bounds = { minWidth: 0, maxWidth: "100%" };
const heading = { margin: "0 0 12px", fontSize: 14, fontWeight: 600, lineHeight: 1.25 };

export default function ProgressGroupSizesColors() {
  return (
    <div style={{ ...bounds, display: "grid", gap: 24 }}>
      <section style={bounds} data-comparison-scene="sizes">
        <h4 style={heading}>sizes</h4>
        <CSpace direction="column" size="16px" style={{ maxWidth: 520 }}>
          {sizes.map(size => (
            <div key={size} style={{ display: "grid", gridTemplateColumns: "24px 1fr", alignItems: "center", gap: 12 }}>
              <span>{size}</span>
              <CProgressGroup items={samples} size={size} />
            </div>
          ))}
        </CSpace>
      </section>
      <section style={bounds} data-comparison-scene="color">
        <h4 style={heading}>color</h4>
        <CSpace direction="column" size="24px" style={{ maxWidth: 520 }}>
          <CProgressGroup items={items} color="#ff7d00" showText />
          <CProgressGroup items={track} size="lg" />
        </CSpace>
      </section>
    </div>
  );
}
