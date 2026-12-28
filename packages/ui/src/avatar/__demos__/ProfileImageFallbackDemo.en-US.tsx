const labelStyle = {
  color: "var(--c-sys-color-content-tertiary)",
  fontSize: "var(--c-font-size-sm)",
};
export default function ProfileImageFallbackDemo() {
  return (
    <CSpace align="flex-end" size={24} wrap>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar
          lazy
          imageUrl="https://cedar.show/vue/cat.jpg"
          loading="https://cedar.show/vue/cat2.jpg"
          alt="Lazy loading and placeholders"
          size={48}
        />
        <span style={labelStyle}>lazy + loading</span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar
          imageUrl="data:image/png;base64,AA=="
          error="https://cedar.show/vue/cat.jpg"
          alt="Show a placeholder when the image fails to load"
          size={48}
        />
        <span style={labelStyle}>error image</span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar
          imageUrl="data:image/png;base64,AA=="
          alt="Error slot"
          size={48}
          errorContent={<>NA</>}
        />
        <span style={labelStyle}>error Slot</span>
      </CSpace>
    </CSpace>
  );
}
