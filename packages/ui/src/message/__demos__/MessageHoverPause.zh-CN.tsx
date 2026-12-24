import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageHoverPause() {
  return <CButton onClick={() => Message.info({ content: "鼠标移入暂停自动关闭", duration: 3000, pauseOnHover: true })}>
    悬停暂停关闭
  </CButton>;
}
