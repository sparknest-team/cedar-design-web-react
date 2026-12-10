import { useState } from "react";
export default function EllipsisControlled() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <CButton onClick={() => setExpanded((current) => !current)}>
        Toggle externally: {String(expanded)}
      </CButton>
      <CEllipsis
        style={{ width: 240, maxWidth: "100%" }}
        lineClamp={2}
        expandTrigger="click"
        tooltip={false}
        expand={expanded}
        onExpandChange={setExpanded}
      >
        This longer description shows how text wraps within a narrow container.
        Click or use the keyboard to expand and collapse it. Resize the
        container to see the text reflow.
      </CEllipsis>
    </div>
  );
}
