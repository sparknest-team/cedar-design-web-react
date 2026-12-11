import { useState } from "react";

export default function BasicDrawer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton status="primary" onClick={() => setOpen(true)}>打开抽屉</CButton>
      <CDrawer open={open} onOpenChange={setOpen} title="标题" width={340} unmountOnClose>
        <div>可以根据场景自定义抽屉正文，点击确认按钮后将立即关闭。</div>
      </CDrawer>
    </>
  );
}
