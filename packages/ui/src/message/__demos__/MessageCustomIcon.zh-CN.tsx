import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageCustomIcon() {
  return <CButton onClick={() => Message.info({ content: "这是一条信息提示！", icon: <CIconFaceSmileFill /> })}>
    信息提示
  </CButton>;
}
