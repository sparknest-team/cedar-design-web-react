export default function FormFeedback() {
  return (
    <CForm style={{ maxWidth: 600 }}>
      <CFormItem field="name" label="Username" validateStatus="success" feedback>
        <CInput placeholder="Please enter your username..." />
      </CFormItem>
    </CForm>
  );
}
