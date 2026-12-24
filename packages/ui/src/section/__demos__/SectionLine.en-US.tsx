import { useState } from "react";

export default function SectionLine() {
  const [expanded, setExpanded] = useState(false);

  return (
    <CSection
      title="Release history"
      extra={
        <CButton aria-expanded={expanded} onClick={() => setExpanded((prev) => !prev)}>
          {expanded ? "Show latest" : "Show all"}
        </CButton>
      }
    >
      <ul>
        <li>v1.2 · Added project export</li>
        {expanded && <li>v1.1 · Added member management</li>}
      </ul>
    </CSection>
  );
}
