const inbox = (
  <span style={{ display: "inline-block", padding: 12, border: "1px solid currentColor", borderRadius: 4 }}>Inbox</span>
);

export default function BadgeCustom() {
  return (
    <CSpace wrap size={24}>
      <CBadge content="NEW">
        {inbox}
      </CBadge>
      <CBadge content="HOT" mode="inline" inlinePosition="start">
        {inbox}
      </CBadge>
      <CBadge content="HOT" mode="inline" inlinePosition="end">
        {inbox}
      </CBadge>
    </CSpace>
  );
}
