export default function Alert() {
  return (
    <CButton onClick={() => CDialog.alert({ title: "提示", message: "这是一条提示信息。", type: "info" })}>
      提示
    </CButton>
  );
}
