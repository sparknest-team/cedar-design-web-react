export default function ResultDemo() {
  return (
    <CResult
      status="danger"
      title="No internet "
      icon={<CIconFaceFrownFill />}
      subtitle="DNS_PROBE_FINISHED_NO_INTERNET"
      extra={<CButton status="primary">Refresh</CButton>}
    >
      <CTypography style={{ background: "var(--c-sys-color-fill-subtle, var(--color-fill-2))", padding: 24 }}>
        <CTypographyParagraph>Try:</CTypographyParagraph>
        <ul>
          <li>Checking the network cables, modem, and router</li>
          <li>Reconnecting to Wi-Fi</li>
        </ul>
      </CTypography>
    </CResult>
  );
}
