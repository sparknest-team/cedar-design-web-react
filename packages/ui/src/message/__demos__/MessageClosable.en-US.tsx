import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageClosable() {
  return <CButton onClick={() => Message.info({ content: "This is an info message!", closable: true })}>
    Closeable Message
  </CButton>;
}
