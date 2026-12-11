
export default function TypographyTextStyles() {
  return (
    <CSpace wrap size={16}>
      <CTypography.Text bold>Important</CTypography.Text>
      <CTypography.Text underline>Underlined text</CTypography.Text>
      <CTypography.Text delete>Previous price</CTypography.Text>
      <CTypography.Text code>pnpm build</CTypography.Text>
      <CTypography.Text mark>Highlighted text</CTypography.Text>
      <CTypography.Text status="success">Published</CTypography.Text>
    </CSpace>
  );
}
