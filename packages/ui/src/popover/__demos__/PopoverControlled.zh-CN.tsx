import { useState } from "react";

export default function PopoverControlled() {
  const [accept, setAccept] = useState(true);
  const [open, setOpen] = useState(false);
  const [proposal, setProposal] = useState(false);
  return (
    <section>
      <CCheckbox checked={accept} onValueChange={checked => setAccept(checked === true)}>接受关闭请求</CCheckbox>{" "}
      <CPopover title="审批信息" open={open} popupContainer={false}
        onOpenChange={next => {
          setProposal(next);
          if (next || accept) setOpen(next);
        }}
        content={<div style={{ display: "grid", gap: 4 }}>
          <span>审批备注</span>
          <CInput aria-label="审批备注" defaultValue="请复核" />
        </div>}>
        <CButton size="sm">编辑审批备注</CButton>
      </CPopover>
      <output aria-live="polite">当前 {String(open)} · 请求 {String(proposal)}</output>
    </section>
  );
}
