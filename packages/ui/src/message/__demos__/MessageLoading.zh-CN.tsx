import { useEffect, useRef } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageLoading() {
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

  function load() {
    const message = Message.loading("正在加载中...");
    const timer = window.setTimeout(() => {
      pending.current.delete(timer);
      message.close();
      Message.success("加载完成");
    }, 2000);
    pending.current.set(timer, message);
  }

  return <CSpace><CButton status="primary" onClick={load}>加载中</CButton></CSpace>;
}
