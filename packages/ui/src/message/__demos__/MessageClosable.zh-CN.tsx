import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageClosable() {
  return <CButton onClick={() => Message.info({ content: "这是一条信息提示！", closable: true })}>
    可关闭提示
  </CButton>;
}
