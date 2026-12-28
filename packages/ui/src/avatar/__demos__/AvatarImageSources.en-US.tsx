const labelStyle = {
  color: "var(--c-sys-color-content-tertiary)",
  fontSize: "var(--c-font-size-sm)",
};
export default function AvatarImageSources() {
  return (
    <CSpace align="center" size={16} wrap>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar imageUrl="https://cedar.show/vue/cat.jpg" alt="A cat" />
        <span style={labelStyle}>image-url</span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar
          imageUrl="https://cedar.show/vue/cat2.jpg"
          alt="A cat"
          size={48}
          shape="square"
        />
        <span style={labelStyle}>Square image</span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar size={48} autoFixFontSize={false}>
          <CImage
            src="https://cedar.show/vue/cat.jpg"
            alt="Default slot image"
            width={48}
            height={48}
            objectFit="cover"
            previewDisabled
          />
        </CAvatar>
        <span style={labelStyle}>Custom content image</span>
      </CSpace>
    </CSpace>
  );
}
