const inbox = (
  <span style={{ display: "inline-block", padding: 12, border: "1px solid currentColor", borderRadius: 4 }}>Inbox</span>
);

export default function BadgeDemo() {
  return (
    <CSpace wrap size={24}>
      <CBadge content={0}>
        {inbox}
      </CBadge>
      <CBadge content={0} showZero>
        {inbox}
      </CBadge>
      <CBadge content={100} max={10}>
        {inbox}
      </CBadge>
      <CBadge content={100}>
        {inbox}
      </CBadge>
      <CBadge content={1000} max={999}>
        {inbox}
      </CBadge>
    </CSpace>
  );
}
