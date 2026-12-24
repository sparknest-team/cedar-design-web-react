export default function CodeAppearance() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 420 }}>
      <CVerificationCode
        defaultValue="1234"
        length={4}
        masked
        maskSymbol="*"
        aria-label="Masked verification code"
      />
      <CVerificationCode
        defaultValue="1234"
        length={4}
        variant="filled"
        size="lg"
        align="start"
        gutter={12}
        aria-label="Filled verification code"
      />
      <CVerificationCode
        defaultValue="12"
        length={4}
        variant="standard"
        status="primary"
        aria-label="Standard verification code"
      />
    </div>
  );
}
