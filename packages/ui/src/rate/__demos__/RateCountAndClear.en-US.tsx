export default function RateCountAndClear() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="clear"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>clear</h4>
        <CRate defaultValue={3} clearable />
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="count"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>count</h4>
        <CRate count={10} />
      </section>
    </div>
  );
}
