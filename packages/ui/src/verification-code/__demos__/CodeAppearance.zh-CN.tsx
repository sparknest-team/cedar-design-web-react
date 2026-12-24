export default function CodeAppearance() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 420 }}>
      <CVerificationCode
        defaultValue="1234"
        length={4}
        masked
        maskSymbol="*"
        aria-label="掩码验证码"
      />
      <CVerificationCode
        defaultValue="1234"
        length={4}
        variant="filled"
        size="lg"
        align="start"
        gutter={12}
        aria-label="填充验证码"
      />
      <CVerificationCode
        defaultValue="12"
        length={4}
        variant="standard"
        status="primary"
        aria-label="线条验证码"
      />
    </div>
  );
}
