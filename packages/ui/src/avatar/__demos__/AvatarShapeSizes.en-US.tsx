const numericSizes = [24, 32, 40, 48, 64] as const;
const imageSizes = [28, 36, 48, 64, 78];
const cssSizes = ["3rem", "2.5em", "48px"];
const labels = { 24: "A", 32: "B", 40: "C", 48: "D", 64: "E" };
const labelStyle = {
  color: "var(--c-sys-color-content-tertiary)",
  fontSize: "var(--c-font-size-sm)",
};
export default function AvatarShapeSizes() {
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="size"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>size</h4>
        <CSpace direction="column" size={20}>
          <CSpace align="flex-end" size={16} wrap>
            {numericSizes.map((size) => (
              <CSpace key={size} direction="column" align="center" size={8}>
                <CAvatar size={size}>{labels[size]}</CAvatar>
                <span style={labelStyle}>{size}px</span>
              </CSpace>
            ))}
          </CSpace>
          <CSpace align="flex-end" size={16} wrap>
            {imageSizes.map((size) => (
              <CSpace key={size} direction="column" align="center" size={8}>
                <CAvatar
                  imageUrl="https://cedar.show/vue/cat.jpg"
                  alt={`${size}px`}
                  size={size}
                />
                <span style={labelStyle}>{size}px</span>
              </CSpace>
            ))}
          </CSpace>
          <CSpace align="flex-end" size={16} wrap>
            {cssSizes.map((size) => (
              <CSpace key={size} direction="column" align="center" size={8}>
                <CAvatar size={size}>Aa</CAvatar>
                <span style={labelStyle}>{size}</span>
              </CSpace>
            ))}
          </CSpace>
        </CSpace>
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="shape"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>shape</h4>
        <CSpace align="flex-end" size={16} wrap>
          <CSpace direction="column" align="center" size={8}>
            <CAvatar>Circle</CAvatar>
            <span style={labelStyle}>circle</span>
          </CSpace>
          <CSpace direction="column" align="center" size={8}>
            <CAvatar shape="square">square</CAvatar>
            <span style={labelStyle}>square</span>
          </CSpace>
          <CSpace direction="column" align="center" size={8}>
            <CAvatar
              imageUrl="https://cedar.show/vue/cat.jpg"
              alt="Circular image"
            />
            <span style={labelStyle}>circle · image</span>
          </CSpace>
          <CSpace direction="column" align="center" size={8}>
            <CAvatar
              imageUrl="https://cedar.show/vue/cat.jpg"
              alt="Square image"
              shape="square"
            />
            <span style={labelStyle}>square · image</span>
          </CSpace>
        </CSpace>
      </section>
    </div>
  );
}
