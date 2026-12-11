import { useState } from "react";

export default function Nested() {
  const [open, setOpen] = useState(false);
  const [nested, setNested] = useState(false);
  return (
    <>
      <CButton status="primary" onClick={() => setOpen(true)}>打开抽屉</CButton>
      <CDrawer open={open} onOpenChange={setOpen} title="标题" width={500} unmountOnClose>
        <div style={{ marginBottom: 20 }}>可以根据场景自定义抽屉正文，点击确认按钮后将立即关闭。</div>
        <CButton status="primary" onClick={() => setNested(true)}>打开嵌套抽屉</CButton>
      </CDrawer>
      <CDrawer open={nested} onOpenChange={setNested} title="标题" unmountOnClose>
        <div>可以根据场景自定义抽屉正文，点击确认按钮后将立即关闭。</div>
      </CDrawer>
    </>
  );
}
