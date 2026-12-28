const fits = ["fill", "contain", "cover", "none", "scale-down"] as const;

export default function Fit() {
  return (
    <CSpace size={16} wrap>
      {fits.map((fit) => (
        <CSpace key={fit} direction="column" align="center" size={8}>
          <CImage
            width="120"
            height="120"
            objectFit={fit}
            previewDisabled
            src="https://cedar.show/vue/cat.jpg"
            alt="Cat"
          />
          <span style={{ color: "var(--c-sys-color-content-tertiary)", fontSize: 12 }}>
            {fit}
          </span>
        </CSpace>
      ))}
    </CSpace>
  );
}
