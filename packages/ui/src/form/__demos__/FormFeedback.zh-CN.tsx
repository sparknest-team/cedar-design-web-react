export default function FormFeedback() {
  return (
    <CForm style={{ maxWidth: 600 }}>
      <CFormItem field="name" label="用户名" validateStatus="success" feedback>
        <CInput placeholder="请输入用户名..." />
      </CFormItem>
    </CForm>
  );
}
