import { useState } from "react";

export default function PopoverControlled() {
  const [accept, setAccept] = useState(true);
  const [open, setOpen] = useState(false);
  const [proposal, setProposal] = useState(false);
  return (
    <section>
      <CCheckbox checked={accept} onValueChange={checked => setAccept(checked === true)}>Accept close requests</CCheckbox>{" "}
      <CPopover title="Approval details" open={open} popupContainer={false}
        onOpenChange={next => {
          setProposal(next);
          if (next || accept) setOpen(next);
        }}
        content={<div style={{ display: "grid", gap: 4 }}>
          <span>Approval note</span>
          <CInput aria-label="Approval note" defaultValue="Please review" />
        </div>}>
        <CButton size="sm">Edit approval note</CButton>
      </CPopover>
      <output aria-live="polite">Current {String(open)} · Requested {String(proposal)}</output>
    </section>
  );
}
