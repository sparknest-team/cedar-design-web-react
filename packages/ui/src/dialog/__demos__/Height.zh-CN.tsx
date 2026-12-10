import { useState } from "react";

export default function Height() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>打开长内容对话框</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="长内容" bodyStyle={{ maxHeight: "50vh", overflowY: "auto" }}>
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index}>{index + 1}. 长内容可滚动，标题和操作按钮保持可见。</p>
        ))}
      </CDialog>
    </>
  );
}
