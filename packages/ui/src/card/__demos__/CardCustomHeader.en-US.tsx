export default function CardCustomHeader() {
  return (
    <CCard
      title="Fallback title"
      header={
        <header style={{ padding: 16 }}>
          <strong>Custom header</strong>
          <p style={{ margin: "8px 0 0" }}>Replaces the title and subtitle region.</p>
        </header>
      }
    >
      Card content
    </CCard>
  );
}
