export default function FormDisabled() {
  return (
    <CForm style={{ maxWidth: 600 }} disabled>
      <CFormItem field="name" label="Username">
        <CInput placeholder="Please enter your username..." />
      </CFormItem>
    </CForm>
  );
}
