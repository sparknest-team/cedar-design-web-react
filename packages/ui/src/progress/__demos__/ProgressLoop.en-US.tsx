export default function ProgressLoop() {
  return (
    <CSpace direction="column" size="16px">
      <CProgress indeterminate aria-label="Loading" />
      <CProgress mode="circle" indeterminate aria-label="Loading" />
      <CProgress percent={60} animation />
    </CSpace>
  );
}
