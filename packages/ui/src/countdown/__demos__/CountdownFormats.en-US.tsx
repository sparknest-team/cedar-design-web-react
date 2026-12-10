const bounds = { minWidth: 0, maxWidth: "100%" };
const heading = { margin: "0 0 12px", fontSize: 14, fontWeight: 600, lineHeight: 1.25 };
const block = {
  display: "inline-flex", alignItems: "center", justifyContent: "center",
  width: 36, height: 36, borderRadius: 8,
  color: "var(--c-color-white)", background: "var(--c-color-primary-6)",
};
const colon = { margin: "0 6px", fontWeight: 500 };

export default function CountdownFormats() {
  return (
    <div style={{ ...bounds, display: "grid", gap: 24 }}>
      <section style={bounds} data-comparison-scene="format">
        <h4 style={heading}>format</h4>
        <CCountdown time={4 * 24 * 60 * 60 * 1000} format="DD [days] HH [hours] mm [minutes] ss [seconds]" />
      </section>
      <section style={bounds} data-comparison-scene="millisecond">
        <h4 style={heading}>millisecond</h4>
        <CCountdown time={2 * 60 * 60 * 1000} format="HH:mm:ss.SSS" />
      </section>
      <section style={bounds} data-comparison-scene="custom">
        <h4 style={heading}>custom</h4>
        <CCountdown time={108000000}>
          {({ hours, minutes, seconds }) => (
            <>
              <span style={block}>{hours}</span><span style={colon}>:</span>
              <span style={block}>{minutes}</span><span style={colon}>:</span>
              <span style={block}>{seconds}</span>
            </>
          )}
        </CCountdown>
      </section>
    </div>
  );
}
