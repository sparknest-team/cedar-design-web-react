export default function DividerContentFlow() {
  return (
    <section>
      <h4>Minimum explicit width</h4>
      <div style={{ maxWidth: 280 }}>
        <CDivider
          data-min-line
          thickness={1}
          spacing={0}
          description="Content stays in normal flow"
        />
        <p style={{ margin: 0 }}>Following content</p>
      </div>
      <h4>Multiline content</h4>
      <div style={{ maxWidth: 280 }}>
        <CDivider
          data-multiline
          thickness={4}
          spacing={0}
          description="A wrapping section title reserves its full height"
        />
        <p style={{ margin: 0 }}>Following content</p>
      </div>
      <h4>Custom content</h4>
      <div style={{ maxWidth: 280 }}>
        <CDivider data-custom-content spacing={0}>
          <span style={{ padding: "12px 0" }}>
            First line
            <br />
            Second line
          </span>
        </CDivider>
        <p style={{ margin: 0 }}>Following content</p>
      </div>
      <p>hairline takes priority and halves the theme width.</p>
    </section>
  );
}
