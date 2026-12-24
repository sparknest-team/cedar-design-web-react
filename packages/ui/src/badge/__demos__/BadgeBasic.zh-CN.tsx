const inbox = (
  <span style={{ display: "inline-block", padding: 12, border: "1px solid currentColor", borderRadius: 4 }}>收件箱</span>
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
      <CBadge badgeContent={<span aria-label="新动态">!</span>}>
        {inbox}
      </CBadge>
    </CSpace>
  );
}
