import { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";

export default function ShadowTransferDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [open, setOpen] = useState(false);
  const hint = useId();
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);
  return <section>
    <button type="button" onClick={() => setOpen(true)}>打开审核人编辑器</button>
    <p id={hint}>按姓名搜索。</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <CForm layout="vertical">
        <CForm.Item label="审核人" validateStatus="danger" help="发送申请前请添加审核人。">
          <CTransfer showSearch data={[{ value: "alice", label: "小林" }, { value: "bob", label: "小周" }]} editMode="click"
            open={open} onOpenChange={setOpen} popupContainer={shadow.ownerDocument.body}
            aria-label="审核人" sourceSearchProps={{ "aria-describedby": hint }} />
        </CForm.Item>
      </CForm>, shadow,
    )}
  </section>;
}
