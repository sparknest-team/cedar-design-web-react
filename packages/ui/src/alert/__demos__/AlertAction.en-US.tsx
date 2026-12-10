export default function AlertAction() {
  return (
    <CSpace direction="column" size="lg" style={{ width: "100%" }}>
      <CAlert
        closable
        action={
          <CButton size="sm" status="primary">
            Detail
          </CButton>
        }
      >
        This is an info alert.
      </CAlert>
      <CAlert
        title="Example"
        closable
        action={
          <CButton size="sm" status="primary">
            Detail
          </CButton>
        }
      >
        This is an info alert.
      </CAlert>
    </CSpace>
  );
}
