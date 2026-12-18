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
    <button type="button" onClick={() => setOpen(true)}>Open accent editor</button>
    <p id={hint}>Use the preset colors to match the brand.</p>
    <div ref={attachShadow} />
    {shadow && createPortal(
      <CForm layout="vertical">
        <CForm.Item label="Brand accent" validateStatus="danger" help="Choose a color from the brand palette.">
          <CColor editMode="click" value={value} onValueChange={setValue} showPreset
            presetColors={["#008A65", "#374FAE"]} open={open} onOpenChange={setOpen}
            popupContainer={shadow.ownerDocument.body} aria-label="Brand accent" aria-describedby={hint} />
        </CForm.Item>
      </CForm>, shadow,
    )}
    <output aria-label="Saved accent">{value}</output>
  </section>;
}
