const positions = ["start", "end"] as const;

export default function BadgeInline() {
  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CBadge content={1000} />
        <CBadge content={1000} dot />
      </CSpace>
      {positions.map((position) => (
        <CSpace key={position} wrap>
          <CBadge
            mode="inline"
            inlinePosition={position}
            content={9}
            description="Messages"
          />
          <CBadge
            mode="inline"
            inlinePosition={position}
            dot
            content={9}
            description="Messages"
          />
        </CSpace>
      ))}
    </CSpace>
  );
}
