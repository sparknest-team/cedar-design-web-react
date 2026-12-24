import { useId, useRef } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageUpdateInPlace() {
  const id = useId();
  const index = useRef(0);

  function update() {
    Message.info({ id, content: `这是一条信息提示 ${index.current++}`, duration: 2000, resetOnUpdate: true });
  }

  return <CButton onClick={update}>更新信息提示</CButton>;
}
