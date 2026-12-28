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
          alt="懒加载与占位图"
          size={48}
        />
        <span style={labelStyle}>lazy + loading</span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar
          imageUrl="data:image/png;base64,AA=="
          error="https://cedar.show/vue/cat.jpg"
          alt="失败时回退到占位图"
          size={48}
        />
        <span style={labelStyle}>error 图片</span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar
          imageUrl="data:image/png;base64,AA=="
          alt="失败插槽"
          size={48}
          errorContent={<>NA</>}
        />
        <span style={labelStyle}>error 插槽</span>
      </CSpace>
    </CSpace>
  );
}
