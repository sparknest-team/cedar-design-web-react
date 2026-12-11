import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>打开对话框</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="对话框标题" message="这是通过组件打开的基础对话框。"
        onConfirm={() => Message.success("已确认")} onCancel={() => Message.info("已取消")} />
    </>
  );
}
