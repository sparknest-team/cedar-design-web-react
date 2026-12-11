export default function ProgressLoop() {
  return (
    <CSpace direction="column" size="16px">
      <CProgress indeterminate aria-label="加载中" />
      <CProgress mode="circle" indeterminate aria-label="加载中" />
      <CProgress percent={60} animation />
    </CSpace>
  );
}
