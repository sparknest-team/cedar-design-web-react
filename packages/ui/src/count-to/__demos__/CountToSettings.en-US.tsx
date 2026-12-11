const bounds = { minWidth: 0, maxWidth: "100%" };
const heading = { margin: "0 0 12px", fontSize: 14, fontWeight: 600, lineHeight: 1.25 };
const easeOutCubic = (value: number) => 1 - (1 - value) ** 3;

export default function CountToSettings() {
  return (
    <div style={{ ...bounds, display: "grid", gap: 24 }}>
      <section data-comparison-scene="precision" style={bounds}>
        <h4 style={heading}>precision</h4>
        <CCountTo to={123456} precision={2} />
      </section>
      <section data-comparison-scene="duration" style={bounds}>
        <h4 style={heading}>duration</h4>
        <CCountTo to={123456} duration={10000} />
      </section>
      <section data-comparison-scene="timing-function" style={bounds}>
        <h4 style={heading}>timing function</h4>
        <CCountTo to={123456} timingFunction={easeOutCubic} />
      </section>
    </div>
  );
}
