import { useState } from "react";

export default function Container() {
  const [open, setOpen] = useState(false);
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <div ref={setHost} style={{ width: "100%", height: 300, backgroundColor: "var(--c-sys-color-surface-default)",
        position: "relative", overflow: "hidden", lineHeight: "300px", textAlign: "center" }}>
        <CButton status="primary" onClick={() => setOpen(true)}>打开抽屉</CButton>
      </div>
      {host && <CDrawer open={open} onOpenChange={setOpen} title="标题" popupContainer={host}>
        <div>可以根据场景自定义抽屉正文，点击确认按钮后将立即关闭。</div>
      </CDrawer>}
    </>
  );
}
