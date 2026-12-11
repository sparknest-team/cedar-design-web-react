import { useEffect, useRef } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageBatch() {
  const pending = useRef(new Map<number, ReturnType<typeof Message>>());
  useEffect(() => {
    const messages = pending.current;
    return () => {
      for (const [timer, message] of messages) {
        window.clearTimeout(timer);
        message.close();
      }
      messages.clear();
    };
  }, []);

  function show() {
    const message = Message.info("Message 1");
    Message.success("Message 2");
    Message.warning("Message 3");
    const timer = window.setTimeout(() => {
      pending.current.delete(timer);
      message.close();
    }, 1000);
    pending.current.set(timer, message);
  }

  return <CButton onClick={show}>Multiple Messages</CButton>;
}
