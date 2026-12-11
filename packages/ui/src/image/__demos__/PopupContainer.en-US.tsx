export default function PopupContainer() {
  return (
    <div
      id="image-demo-preview-popup-container"
      style={{
        position: "relative",
        height: 220,
        padding: 16,
        overflow: "hidden",
        background: "var(--c-color-fill-2)",
      }}
    >
      <CImage
        width="160"
        src="https://cedar.show/vue/cat.jpg"
        previewProps={{
          popupContainer: "#image-demo-preview-popup-container",
          closable: false,
        }}
        alt="Cat"
      />
    </div>
  );
}
