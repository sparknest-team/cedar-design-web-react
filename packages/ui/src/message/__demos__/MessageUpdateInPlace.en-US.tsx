import { useId, useRef } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageUpdateInPlace() {
  const id = useId();
  const index = useRef(0);

  function update() {
    Message.info({ id, content: `This is an info message ${index.current++}`, duration: 2000, resetOnUpdate: true });
  }

  return <CButton onClick={update}>Update Info Message</CButton>;
}
