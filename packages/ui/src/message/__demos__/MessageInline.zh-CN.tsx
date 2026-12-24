import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageInline() {
  const [open, setOpen] = useState(false);
  return <>
    <CButton status="primary" onClick={() => setOpen(true)}>打开提示</CButton>
    <Message.Component open={open} onOpenChange={setOpen} status="success" position="center" closable duration={0}
      action={<CButton size="sm" variant="text" onClick={() => setOpen(false)}>关闭</CButton>}>
      声明式全局提示
    </Message.Component>
  </>;
}
