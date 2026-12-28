const fits = ["fill", "contain", "cover", "none", "scale-down"] as const;
const labelStyle = {
  color: "var(--c-sys-color-content-tertiary)",
  fontSize: "var(--c-font-size-sm)",
};
export default function AvatarObjectFit() {
  return (
    <CSpace align="flex-end" size={24} wrap>
      {fits.map((fit) => (
        <CSpace key={fit} direction="column" align="center" size={8}>
          <CAvatar
            imageUrl="https://cedar.show/vue/cat.jpg"
            alt={fit}
            objectFit={fit}
            size={56}
          />
          <span style={labelStyle}>{fit}</span>
        </CSpace>
      ))}
    </CSpace>
  );
}
