import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CardContentSlots() {
  const [pinned, setPinned] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCard title="Proposal for review" headingLevel={3} subtitle="Next review"
        titleAction={<CCheckbox size="sm" checked={pinned} onValueChange={value => setPinned(value === true)}>Pin</CCheckbox>}
        description="Summarize the current delivery dependencies."
        topDivider bottomDivider footerAlign="start"
        footer={<output aria-live="polite">{pinned ? "Pinned" : "Unpinned"}</output>}>
        The review covers the schedule and project owners.
      </CCard>
    </CConfigProvider>
  );
}
