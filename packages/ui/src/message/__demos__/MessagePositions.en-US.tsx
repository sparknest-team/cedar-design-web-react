import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessagePositions() {
  return <CSpace>
    <CButton onClick={() => Message.info("This is an info message!")}>Top Message</CButton>
    <CButton onClick={() => Message.info({ content: "This is an info message!", position: "bottom" })}>Bottom Message</CButton>
    <CButton onClick={() => Message.info({ content: "This is an info message!", position: "center" })}>Center Message</CButton>
  </CSpace>;
}
