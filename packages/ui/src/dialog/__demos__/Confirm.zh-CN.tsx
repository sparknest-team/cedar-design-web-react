import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function Confirm() {
  const [open, setOpen] = useState(false);
  async function confirm(danger: boolean) {
    const action = await CDialog.confirm(danger
      ? { title: "危险操作", message: "操作无法撤销，确定继续吗？",
          confirmButtonText: "删除", confirmButtonProps: { variant: "default", status: "danger" } }
      : { title: "确认操作", message: "确定要继续吗？" });
    if (action) Message.info("对话框操作：" + action);
  }
  return (
    <>
      <CSpace>
        <CButton onClick={() => confirm(false)}>确认</CButton>
        <CButton status="danger" onClick={() => confirm(true)}>删除</CButton>
        <CButton onClick={() => setOpen(true)}>组件确认框</CButton>
      </CSpace>
      <CDialog open={open} onOpenChange={setOpen} status="warning" title="确认操作" message="确定要继续吗？" />
    </>
  );
}
