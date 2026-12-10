export default function Messages() {
  return (
    <CSpace>
      <CButton onClick={() => CDialog.info({ title: "Info Notification",
        message: "This is an info description which directly indicates a neutral informative change or action." })}>Info</CButton>
      <CButton status="success" onClick={() => CDialog.success({ title: "Success Notification",
        message: "This is a success notification" })}>Success</CButton>
      <CButton status="warning" onClick={() => CDialog.warning({ title: "Warning Notification",
        message: "This is a warning description which directly indicates a warning that might need attention." })}>Warning</CButton>
      <CButton status="danger" onClick={() => CDialog.error({ title: "Error Notification",
        message: "This is an error description which directly indicates a dangerous or potentially negative action." })}>Error</CButton>
    </CSpace>
  );
}
