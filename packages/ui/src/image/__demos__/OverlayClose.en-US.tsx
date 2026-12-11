export default function OverlayClose() {
  return (
    <CSpace size={16} wrap>
      <CImage
        width="120"
        height="120"
        objectFit="cover"
        src="https://cedar.show/vue/cat.jpg"
        previewProps={{ overlayClosable: true }}
        alt="Cat"
      />
      <CImage
        width="120"
        height="120"
        objectFit="cover"
        src="https://cedar.show/vue/cat2.jpg"
        previewProps={{ overlayClosable: false }}
        alt="Cat"
      />
    </CSpace>
  );
}
