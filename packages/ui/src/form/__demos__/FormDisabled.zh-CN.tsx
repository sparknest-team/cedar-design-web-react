export default function FormDisabled() {
  return (
    <CForm style={{ maxWidth: 600 }} disabled>
      <CFormItem field="name" label="用户名">
        <CInput placeholder="请输入用户名..." />
      </CFormItem>
    </CForm>
  );
}
