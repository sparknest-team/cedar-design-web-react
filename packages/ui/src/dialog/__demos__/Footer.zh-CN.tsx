import { useState } from "react";

export default function Footer() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>打开自定义底部对话框</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="自定义插槽"
        footer={({ close, cancel, confirm }) => (
          <CSpace>
            <CButton variant="text" onClick={() => close()}>稍后</CButton>
            <CButton variant="outline" onClick={() => cancel()}>取消</CButton>
            <CButton status="primary" onClick={() => confirm()}>继续</CButton>
          </CSpace>
        )}>
        需要调整操作的优先级或文案时，可以自定义底部。
      </CDialog>
    </>
  );
}
