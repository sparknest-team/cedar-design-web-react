export default function EllipsisMulti() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <CEllipsis style={{ width: 240, maxWidth: "100%" }} lineClamp={2}>
        This longer description shows how text wraps within a narrow container.
        Click or use the keyboard to expand and collapse it. Resize the
        container to see the text reflow.
      </CEllipsis>
    </div>
  );
}
