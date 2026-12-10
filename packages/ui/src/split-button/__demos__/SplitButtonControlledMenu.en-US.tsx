import { useState } from "react";

export default function SplitButtonControlledMenu() {
  const [accept, setAccept] = useState(false);
  const [open, setOpen] = useState(false);
  const [requested, setRequested] = useState(false);
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={accept} onValueChange={next => setAccept(next === true)}>Accept menu requests</CCheckbox>
        <CButton size="sm" onClick={event => { event.stopPropagation(); setOpen(value => !value); }}>Set menu visibility</CButton>
      </CSpace>
      <CSpace align="center" size={12}>
        <CSplitButton open={open} onOpenChange={next => {
          setRequested(next);
          if (accept) setOpen(next);
        }}
          triggerButtonProps={{ "aria-label": "More export options" }}
          content={<CMenuOption value="csv">Export CSV</CMenuOption>}>
          Export
        </CSplitButton>
        <output aria-live="polite">Current {String(open)} · Requested {String(requested)}</output>
      </CSpace>
    </CSpace>
  );
}
