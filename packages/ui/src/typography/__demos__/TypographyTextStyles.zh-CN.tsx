
export default function TypographyTextStyles() {
  return (
    <CSpace wrap size={16}>
      <CTypography.Text bold>重要提示</CTypography.Text>
      <CTypography.Text underline>下划线文字</CTypography.Text>
      <CTypography.Text delete>原价</CTypography.Text>
      <CTypography.Text code>pnpm build</CTypography.Text>
      <CTypography.Text mark>高亮文字</CTypography.Text>
      <CTypography.Text status="success">已发布</CTypography.Text>
    </CSpace>
  );
}
