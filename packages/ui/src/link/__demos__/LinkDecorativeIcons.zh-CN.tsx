export default function LinkDecorativeIcons() {
  return (
    <CSpace size="sm">
      <CLink icon>默认图标</CLink>
      <CLink icon={<CIconEdit />}>自定义图标</CLink>
    </CSpace>
  );
}
