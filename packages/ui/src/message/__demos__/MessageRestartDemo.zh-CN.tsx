import { useRef, useState } from "react";
import { Message, type MessageInstance } from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageRestartDemo() {
  const message = useRef<MessageInstance>(null);
  const [open, setOpen] = useState(false);
  const [restartCount, setRestartCount] = useState(0);

  function restart() {
    message.current?.restartTimer();
    setRestartCount(count => count + 1);
  }

  return (
    <section>
      <CButton disabled={open} onClick={() => { setRestartCount(0); setOpen(true); }}>打开保存提示</CButton>
      <CButton disabled={!open} onClick={restart}>重新计时</CButton>
      <p role="status">已重置 {restartCount}</p>
      <Message.Component ref={message} open={open} onOpenChange={setOpen} popupContainer={false}
        duration={4000} resetOnUpdate closable closeButtonAriaLabel="关闭保存提示">
        草稿已保存
      </Message.Component>
    </section>
  );
}
