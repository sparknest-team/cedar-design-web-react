export default function LazyAndFallback() {
  return (
    <CSpace size={16} wrap>
      <CImage
        width="160"
        height="120"
        objectFit="cover"
        lazy
        src="https://cedar.show/vue/cat.jpg"
        previewDisabled
        alt="Cat"
      />
      <CImage
        width="160"
        height="120"
        objectFit="cover"
        src="data:image/png;base64,AA=="
        fallbackSrc="https://cedar.show/vue/cat2.jpg"
        previewDisabled
      />
    </CSpace>
  );
}
