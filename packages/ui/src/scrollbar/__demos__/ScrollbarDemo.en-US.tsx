export default function ScrollbarDemo() {
  return (
    <CScrollbar
      role="region"
      tabIndex={0}
      aria-label="Scrollable content"
      style={{ height: 200, overflow: "auto" }}
    >
      <div style={{ height: 2000, width: 2000, backgroundColor: "var(--c-color-primary-light-1)" }}>
        Content
      </div>
    </CScrollbar>
  );
}
