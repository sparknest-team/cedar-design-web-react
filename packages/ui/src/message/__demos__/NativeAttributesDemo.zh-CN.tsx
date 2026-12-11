import { useId, useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function NativeAttributesDemo() {
  const id = useId();
  const [updated, setUpdated] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [open, setOpen] = useState(true);

  return (
    <section aria-label="消息区域原生属性">
      <CButton onClick={() => { setUpdated(true); setOpen(true); }}>
        更新消息说明
      </CButton>
      <span id={id}>{updated ? "保存完成" : "保存提示"}</span>
      <Message.Component
        open={open}
        onOpenChange={setOpen}
        popupContainer={false}
        id={id + "-message"}
        aria-labelledby={id}
        aria-live="polite"
        style={{ outline: updated ? "2px solid currentColor" : undefined }}
        onClick={() => setClicks(count => count + 1)}
        duration={0}
        closable
        closeButtonAriaLabel="关闭消息"
      >
        记录已保存
      </Message.Component>
      <p>共点击消息 {clicks}</p>
    </section>
  );
}
