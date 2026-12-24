export default function ScrollbarType() {
  return (
    <CScrollbar
      type="track"
      role="region"
      tabIndex={0}
      aria-label="可滚动内容"
      style={{ height: 200, overflow: "auto" }}
    >
      <div style={{ height: 2000, width: 2000, backgroundColor: "var(--c-color-primary-light-4)" }}>内容</div>
    </CScrollbar>
  );
}
