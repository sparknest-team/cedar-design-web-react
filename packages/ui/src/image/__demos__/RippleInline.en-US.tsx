export default function RippleInline() {
  return (
    <CSpace size={16} wrap>
      <CImage
        width="120"
        height="120"
        objectFit="cover"
        ripple
        previewDisabled
        src="https://cedar.show/vue/cat.jpg"
        alt="Cat"
      />
      <CImage
        block={false}
        width="120"
        height="120"
        objectFit="cover"
        previewDisabled
        src="https://cedar.show/vue/cat.jpg"
        alt="Cat"
      />
      <CImage
        block={false}
        width="120"
        height="120"
        objectFit="cover"
        previewDisabled
        src="https://cedar.show/vue/cat2.jpg"
        alt="Cat"
      />
    </CSpace>
  );
}
