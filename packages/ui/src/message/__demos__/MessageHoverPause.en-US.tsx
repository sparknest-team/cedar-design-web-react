import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageHoverPause() {
  return <CButton onClick={() => Message.info({ content: "Hover to pause auto close", duration: 3000, pauseOnHover: true })}>
    Reset On Hover
  </CButton>;
}
