import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageDuration() {
  return <CButton onClick={() => Message.info({ content: "这是一条信息提示！", duration: 1000 })}>
    显示 1000ms
  </CButton>;
}
