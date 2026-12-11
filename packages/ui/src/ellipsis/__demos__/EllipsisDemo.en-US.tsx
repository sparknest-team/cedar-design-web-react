export default function EllipsisDemo() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <CEllipsis
        style={{ width: 240, maxWidth: "100%" }}
        lineClamp={2}
        expandTrigger="click"
        tooltip={false}
      >
        This longer description shows how text wraps within a narrow container.
        Click or use the keyboard to expand and collapse it. Resize the
        container to see the text reflow.
      </CEllipsis>
      <p style={{ margin: 0 }}>Space Expand and collapse.</p>
    </div>
  );
}
