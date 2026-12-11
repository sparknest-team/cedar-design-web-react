export default function Alert() {
  return (
    <CButton onClick={() => CDialog.alert({ title: "Alert", message: "This is an alert description.", type: "info" })}>
      Alert
    </CButton>
  );
}
