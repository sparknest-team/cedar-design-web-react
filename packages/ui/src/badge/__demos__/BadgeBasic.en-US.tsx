const inbox = (
  <span style={{ display: "inline-block", padding: 12, border: "1px solid currentColor", borderRadius: 4 }}>Inbox</span>
);

export default function BadgeBasic() {
  return (
    <CSpace wrap size={24}>
      <CBadge content={9}>
        {inbox}
      </CBadge>
      <CBadge content={9} dot>
        {inbox}
      </CBadge>
      <CBadge badgeContent={<span aria-label="New activity">!</span>}>
        {inbox}
      </CBadge>
    </CSpace>
  );
}
