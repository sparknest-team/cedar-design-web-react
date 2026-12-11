import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageCustomIcon() {
  return <CButton onClick={() => Message.info({ content: "This is an info message!", icon: <CIconFaceSmileFill /> })}>
    Info Message
  </CButton>;
}
