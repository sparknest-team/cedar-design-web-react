import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function MessageBasicService() {
  return <CButton onClick={() => Message.info("这是一条信息提示")}>信息提示</CButton>;
}
