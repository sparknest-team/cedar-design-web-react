import { useState } from "react";

export default function PopoverControlled() {
  const [accept, setAccept] = useState(true);
  const [open, setOpen] = useState(false);
  const [proposal, setProposal] = useState(false);
  return (
    <section>
      <label><input type="checkbox" checked={accept} onChange={event => setAccept(event.target.checked)} /> Accept close requests</label>{" "}
      <CPopover title="Approval details" open={open} popupContainer={false}
        onOpenChange={next => {
          setProposal(next);
          if (next || accept) setOpen(next);
        }}
        content={<div>
          <label>Approval note <input defaultValue="Please review" /></label>
        </div>}>
        <button type="button">Edit approval note</button>
      </CPopover>
      <output aria-live="polite">Current {String(open)} · Requested {String(proposal)}</output>
    </section>
  );
}
