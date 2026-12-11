const labelStyle = {
  color: "var(--c-color-text-3)",
  fontSize: "var(--c-font-size-sm)",
};
export default function AvatarImageSources() {
  return (
    <CSpace align="center" size={16} wrap>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar imageUrl="https://cedar.show/vue/cat.jpg" alt="一只猫" />
        <span style={labelStyle}>image-url</span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar
          imageUrl="https://cedar.show/vue/cat2.jpg"
          alt="一只猫"
          size={48}
          shape="square"
        />
        <span style={labelStyle}>方形图片</span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar size={48}>
          <img src="https://cedar.show/vue/cat.jpg" alt="默认插槽中的图片" />
        </CAvatar>
        <span style={labelStyle}>默认插槽 img</span>
      </CSpace>
    </CSpace>
  );
}
