import { useState } from "react";

export default function Padding() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CSpace><CButton onClick={() => setOpen(true)}>打开对话框</CButton></CSpace>
      <CDialog open={open} onOpenChange={setOpen} title="no-padding" bodyStyle={{ padding: 0 }}>
        <div>可以根据场景自定义对话框正文，点击确认按钮后将立即关闭。</div>
      </CDialog>
    </>
  );
}
