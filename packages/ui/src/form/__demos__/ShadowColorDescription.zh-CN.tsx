import { useCallback, useId, useState } from "react";
import { createPortal } from "react-dom";
import type { ColorValue } from "@cedar-design/ui-react/color";

export default function ShadowColorDescription() {
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<ColorValue>("#113355");
  const hint = useId();
  const attachShadow = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  return <section>
    <button type="button" onClick={() => setOpen(true)}>打开强调色编辑器</button>
    <p id={hint}>使用预设色与品牌配色保持一致。</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <CForm layout="vertical">
        <CForm.Item label="品牌强调色" validateStatus="danger" help="请选择品牌色板中的颜色。">
          <CColor editMode="click" value={value} onValueChange={setValue} showPreset
            presetColors={["#008A65", "#374FAE"]} open={open} onOpenChange={setOpen}
            popupContainer={shadow.ownerDocument.body} aria-label="品牌强调色" aria-describedby={hint} />
        </CForm.Item>
      </CForm>, shadow,
    )}
    <output aria-label="已保存的强调色">{value}</output>
  </section>;
}
