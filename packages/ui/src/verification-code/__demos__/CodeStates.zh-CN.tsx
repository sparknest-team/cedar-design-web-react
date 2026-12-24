export default function CodeStates() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 420 }}>
      <CVerificationCode defaultValue="123456" readOnly aria-label="只读验证码" />
      <CVerificationCode defaultValue="123456" disabled aria-label="禁用验证码" />
      <CVerificationCode defaultValue="12" status="danger" aria-label="错误验证码" />
    </div>
  );
}
