import { useState } from "react";

export default function SplitButtonRepeatSelection() {
  const [copies, setCopies] = useState(0);
  return (
    <CSpace align="center" size={12}>
      <CSplitButton popupContainer={false} placement="bottom-start" hideOnSelect={false}
        triggerButtonProps={{ "aria-label": "Open repeat actions" }}
        onSelect={() => setCopies(value => value + 1)}
        content={<>
          <CMenuOption value="copy">Save a copy</CMenuOption>
          <CMenuOption value="blocked" disabled>Unavailable option</CMenuOption>
        </>}>
        Export
      </CSplitButton>
      <output aria-live="polite">Copies {copies}</output>
    </CSpace>
  );
}
