import { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";

const depots = [
  { value: "north", label: "北站" },
  { value: "south", label: "南站" },
];

export default function ShadowTreeSelectDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [open, setOpen] = useState(false);
  const hint = useId();
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  return <section>
    <button type="button" onClick={() => setOpen(true)}>打开站点选择</button>
    <p id={hint}>按站点名称搜索。</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <CForm layout="vertical">
        <CForm.Item label="收货站" validateStatus="danger" help="请选择可接收这笔订单的站点。">
          <CTreeSelect data={depots} multiple filterable needConfirm editMode="click"
            open={open} onOpenChange={setOpen} popupContainer={shadow.ownerDocument.body}
            aria-label="收货站" aria-describedby={hint} />
        </CForm.Item>
      </CForm>, shadow,
    )}
  </section>;
}
