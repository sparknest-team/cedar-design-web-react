export default function LinkDecorativeIcons() {
  return (
    <CSpace size="sm">
      <CLink icon>Default icon</CLink>
      <CLink icon={<CIconEdit />}>Custom icon</CLink>
    </CSpace>
  );
}
