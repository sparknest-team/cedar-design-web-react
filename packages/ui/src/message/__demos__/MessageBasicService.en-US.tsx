import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageBasicService() {
  return <CButton onClick={() => Message.info("This is an info message")}>Info Message</CButton>;
}
