import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageDuration() {
  return <CButton onClick={() => Message.info({ content: "This is an info message!", duration: 1000 })}>
    Duration 1000ms
  </CButton>;
}
