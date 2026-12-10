import { useRef, useState } from "react";

export default function OverlayClick() {
  const [open, setOpen] = useState(false);
  const [closable, setClosable] = useState(false);
  const [clicks, setClicks] = useState(0);
  const opener = useRef<HTMLButtonElement>(null);
  return (
    <section>
      <label><input type="checkbox" checked={closable} onChange={event => setClosable(event.target.checked)} /> 点击背景时关闭</label>
      <button type="button" ref={opener} aria-expanded={open} onClick={() => setOpen(true)}>
        打开配送遮罩
      </button>
      <COverlay open={open} onOpenChange={setOpen} overlayClosable={closable}
        onClick={() => setClicks(value => value + 1)} onClosed={() => opener.current?.focus()}>
        <div role="group" aria-label="配送提示"
          style={{ padding: 16, background: "Canvas", color: "CanvasText" }}>
          <p>配送信息已更新。</p>
          <button type="button" autoFocus onClick={() => setOpen(false)}>关闭配送遮罩</button>
        </div>
      </COverlay>
      <output aria-live="polite">背景点击次数 {clicks}</output>
    </section>
  );
}
