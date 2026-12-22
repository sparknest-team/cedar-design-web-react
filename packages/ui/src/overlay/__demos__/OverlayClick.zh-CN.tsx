import { useRef, useState } from "react";
import type { ButtonInstance } from "@cedar-design/ui-react/button";

export default function OverlayClick() {
  const [open, setOpen] = useState(false);
  const [closable, setClosable] = useState(false);
  const [clicks, setClicks] = useState(0);
  const opener = useRef<ButtonInstance>(null);
  return (
    <section>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={closable} onValueChange={checked => setClosable(checked === true)}>点击背景时关闭</CCheckbox>
        <CButton size="sm" ref={opener} aria-expanded={open} onClick={() => setOpen(true)}>
          打开配送遮罩
        </CButton>
      </CSpace>
      <COverlay open={open} onOpenChange={setOpen} overlayClosable={closable}
        onClick={() => setClicks(value => value + 1)} onClosed={() => opener.current?.focus()}>
        <div role="group" aria-label="配送提示"
          style={{ padding: 16, background: "Canvas", color: "CanvasText" }}>
          <p>配送信息已更新。</p>
          <CButton size="sm" autoFocus onClick={() => setOpen(false)}>关闭配送遮罩</CButton>
        </div>
      </COverlay>
      <output aria-live="polite">背景点击次数 {clicks}</output>
    </section>
  );
}
