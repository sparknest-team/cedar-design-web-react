import { useState } from "react";

export default function Labels() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>打开对话框</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="标题" unmountOnClose
        confirmButtonText="确认" cancelButtonText="退出">
        <div>可以根据场景自定义对话框正文，点击确认按钮后将立即关闭。</div>
      </CDialog>
    </>
  );
}
