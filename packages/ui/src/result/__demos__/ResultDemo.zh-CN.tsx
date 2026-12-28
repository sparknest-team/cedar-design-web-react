export default function ResultDemo() {
  return (
    <CResult
      status="danger"
      title="网络未连接"
      icon={<CIconFaceFrownFill />}
      subtitle="DNS_PROBE_FINISHED_NO_INTERNET"
      extra={<CButton status="primary">刷新</CButton>}
    >
      <CTypography style={{ background: "var(--c-sys-color-fill-subtle, var(--color-fill-2))", padding: 24 }}>
        <CTypographyParagraph>请尝试以下操作：</CTypographyParagraph>
        <ul>
          <li>检查网线、调制解调器和路由器</li>
          <li>重新连接到无线网络</li>
        </ul>
      </CTypography>
    </CResult>
  );
}
