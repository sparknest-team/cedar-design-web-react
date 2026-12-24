export default function CodeStates() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 420 }}>
      <CVerificationCode defaultValue="123456" readOnly aria-label="Read-only verification code" />
      <CVerificationCode defaultValue="123456" disabled aria-label="Disable verification code" />
      <CVerificationCode defaultValue="12" status="danger" aria-label="Invalid verification code" />
    </div>
  );
}
