import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessagePositions() {
  return <CSpace>
    <CButton onClick={() => Message.info("这是一条信息提示！")}>顶部提示</CButton>
    <CButton onClick={() => Message.info({ content: "这是一条信息提示！", position: "bottom" })}>底部提示</CButton>
    <CButton onClick={() => Message.info({ content: "这是一条信息提示！", position: "center" })}>居中提示</CButton>
  </CSpace>;
}
