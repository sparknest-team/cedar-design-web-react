export default function EllipsisTooltip() {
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
        tooltip={{
          status: "primary",
          trigger: ["hover", "focus", "click"],
          content: "Additional hint shown once, separately from the body.",
        }}
      >
        This longer description shows how text wraps within a narrow container.
        Click or use the keyboard to expand and collapse it. Resize the
        container to see the text reflow.
      </CEllipsis>
    </div>
  );
}
