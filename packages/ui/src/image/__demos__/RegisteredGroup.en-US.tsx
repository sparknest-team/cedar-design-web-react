export default function RegisteredGroup() {
  return (
    <CImagePreviewGroup loop>
      <CSpace size={16} wrap>
        <CImage
          src="https://cedar.show/vue/cat.jpg"
          width="120"
          height="120"
          objectFit="cover"
          alt="Cat"
        />
        <CImage
          src="https://cedar.show/vue/cat2.jpg"
          width="120"
          height="120"
          objectFit="cover"
          alt="Cat"
        />
      </CSpace>
    </CImagePreviewGroup>
  );
}
