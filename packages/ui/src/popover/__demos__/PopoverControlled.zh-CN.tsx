import { useState } from "react";

export default function PopoverControlled() {
  const [accept, setAccept] = useState(true);
  const [open, setOpen] = useState(false);
  const [proposal, setProposal] = useState(false);
  return (
    <section>
      <label><input type="checkbox" checked={accept} onChange={event => setAccept(event.target.checked)} /> 接受关闭请求</label>{" "}
      <CPopover title="审批信息" open={open} popupContainer={false}
        onOpenChange={next => {
          setProposal(next);
          if (next || accept) setOpen(next);
        }}
        content={<div>
          <label>审批备注 <input defaultValue="请复核" /></label>
        </div>}>
        <button type="button">编辑审批备注</button>
      </CPopover>
      <output aria-live="polite">当前 {String(open)} · 请求 {String(proposal)}</output>
    </section>
  );
}
