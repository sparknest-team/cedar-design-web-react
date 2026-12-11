export default function LinkUnderlineModes() {
  return (
    <CSpace size="sm">
      <CLink status="primary" underline="always">
        始终显示
      </CLink>
      <CLink status="primary" underline="hover">
        悬停显示
      </CLink>
      <CLink status="primary" underline="none">
        不显示
      </CLink>
    </CSpace>
  );
}
