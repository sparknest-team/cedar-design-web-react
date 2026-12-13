export default function TypographyTextStyles() {
  return (
    <CSpace direction="column" align="flex-start" size={10}>
      <CTypography.Text>Cedar Design</CTypography.Text>
      <CTypography.Text status="secondary">Secondary</CTypography.Text>
      <CTypography.Text status="tertiary">Tertiary</CTypography.Text>
      <CTypography.Text status="info">Info</CTypography.Text>
      <CTypography.Text status="primary">Primary</CTypography.Text>
      <CTypography.Text status="success">Success</CTypography.Text>
      <CTypography.Text status="warning">Warning</CTypography.Text>
      <CTypography.Text status="danger">Danger</CTypography.Text>
      <CTypography.Text bold>Bold</CTypography.Text>
      <CTypography.Text disabled>Disabled</CTypography.Text>
      <CTypography.Text mark>Mark</CTypography.Text>
      <CTypography.Text underline>Underline</CTypography.Text>
      <CTypography.Text delete>Line through</CTypography.Text>
      <CTypography.Text code>Code snippet</CTypography.Text>
    </CSpace>
  );
}
