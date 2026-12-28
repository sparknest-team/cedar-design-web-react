export default function Presentation() {
  return (
    <CSpace size={16} wrap>
      <CSpace direction="column" align="center" size={8}>
        <CImage
          width="160"
          height="100"
          objectFit="cover"
          objectPosition="left top"
          previewDisabled
          src="https://cedar.show/vue/cat.jpg"
          alt="Cat"
        />
        <span style={{ color: "var(--c-sys-color-content-tertiary)", fontSize: 12 }}>
          160×100 · left top
        </span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CImage
          width="100"
          height="100"
          objectFit="cover"
          radius={12}
          previewDisabled
          src="https://cedar.show/vue/cat.jpg"
          alt="Cat"
        />
        <span style={{ color: "var(--c-sys-color-content-tertiary)", fontSize: 12 }}>
          radius 12
        </span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CImage
          width="100"
          height="100"
          objectFit="cover"
          radius="50%"
          previewDisabled
          src="https://cedar.show/vue/cat.jpg"
          alt="Cat"
        />
        <span style={{ color: "var(--c-sys-color-content-tertiary)", fontSize: 12 }}>
          radius 50%
        </span>
      </CSpace>
    </CSpace>
  );
}
