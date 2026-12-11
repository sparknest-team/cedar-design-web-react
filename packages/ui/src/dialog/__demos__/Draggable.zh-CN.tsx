import { useState } from "react";

export default function Draggable() {
  const [open, setOpen] = useState(false);
  const [draggable, setDraggable] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>打开拖动示例</CButton>
      <CDialog open={open} onOpenChange={setOpen} draggable={draggable} fullscreen={fullscreen} title="拖动标题"
        onKeyDown={event => {
          const key = event.key.toLowerCase();
          if (key === "d" || key === "f") {
            event.preventDefault();
            if (key === "d") setDraggable(value => !value);
            else setFullscreen(value => !value);
          }
        }}>
        <p>拖动标题时按 D 开关拖动，按 F 开关全屏。关闭后可以重新打开。</p>
        <CSpace wrap>
          <CButton onClick={() => setDraggable(value => !value)}>{draggable ? "禁用拖动" : "启用拖动"}</CButton>
          <CButton onClick={() => setFullscreen(value => !value)}>{fullscreen ? "退出全屏" : "进入全屏"}</CButton>
        </CSpace>
        <p role="status">{draggable ? "允许拖动" : "拖动已停止"}</p>
      </CDialog>
    </>
  );
}
