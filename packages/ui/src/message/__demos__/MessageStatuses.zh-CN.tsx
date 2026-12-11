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
    const message = Message.loading("This is a loading message!");
    const timer = window.setTimeout(() => {
      pending.current.delete(timer);
      message.close();
      Message.success("Loaded");
    }, 2000);
    pending.current.set(timer, message);
  }

  return <>
    <div><CSpace>
      <CButton onClick={() => Message.info("This is an info message!")}>Info Message</CButton>
      <CButton status="success" onClick={() => Message.success("This is a success message!")}>Success Message</CButton>
      <CButton status="warning" onClick={() => Message.warning("This is a warning message!")}>Warning Message</CButton>
      <CButton status="danger" onClick={() => Message.error("This is an error message!")}>Error Message</CButton>
    </CSpace></div>
    <div style={{ marginTop: 20 }}><CSpace>
      <CButton onClick={() => Message("This is a default message!")}>Default Message</CButton>
      <CButton onClick={() => Message({ content: "This is a default message!", icon: <CIconExclamationCircleFill /> })}>
        Default Message With Icon
      </CButton>
      <CButton status="primary" onClick={load}>Loading Message</CButton>
    </CSpace></div>
  </>;
}
