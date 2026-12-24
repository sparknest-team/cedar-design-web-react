import { useEffect, useRef } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageStatuses() {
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

  return <>
    <div><CSpace>
      <CButton onClick={() => Message.info("这是一条信息提示！")}>信息提示</CButton>
      <CButton status="success" onClick={() => Message.success("这是一条成功提示！")}>成功提示</CButton>
      <CButton status="warning" onClick={() => Message.warning("这是一条警告提示！")}>警告提示</CButton>
      <CButton status="danger" onClick={() => Message.error("这是一条错误提示！")}>错误提示</CButton>
    </CSpace></div>
    <div style={{ marginTop: 20 }}><CSpace>
      <CButton onClick={() => Message("这是一条默认提示！")}>默认提示</CButton>
      <CButton onClick={() => Message({ content: "这是一条默认提示！", icon: <CIconExclamationCircleFill /> })}>
        带图标默认提示
      </CButton>
      <CButton status="primary" onClick={load}>加载中提示</CButton>
    </CSpace></div>
  </>;
}
