export default function Messages() {
  return (
    <CSpace>
      <CButton onClick={() => CDialog.info({ title: "信息提示",
        message: "这条消息用于说明一般性变更或操作。" })}>信息</CButton>
      <CButton status="success" onClick={() => CDialog.success({ title: "成功提示",
        message: "这是一条成功消息。" })}>成功</CButton>
      <CButton status="warning" onClick={() => CDialog.warning({ title: "警告提示",
        message: "这条警告消息说明可能需要留意的操作。" })}>警告</CButton>
      <CButton status="danger" onClick={() => CDialog.error({ title: "错误提示",
        message: "这条错误消息说明操作未能成功。" })}>错误</CButton>
    </CSpace>
  );
}
