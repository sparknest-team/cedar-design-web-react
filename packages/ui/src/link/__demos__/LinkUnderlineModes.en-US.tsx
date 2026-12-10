export default function LinkUnderlineModes() {
  return (
    <CSpace size="sm">
      <CLink status="primary" underline="always">
        Always
      </CLink>
      <CLink status="primary" underline="hover">
        On hover
      </CLink>
      <CLink status="primary" underline="none">
        None
      </CLink>
    </CSpace>
  );
}
