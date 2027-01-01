const photos = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

export default function CustomIndicator() {
  return (
    <CCarousel
      style={{ width: 600, height: 240 }}
      renderIndicator={({ index, length, to }) => (
        <div style={{ position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 4 }}>
          {Array.from({ length }, (_, i) => (
            <CButton
              key={i}
              size="xs"
              shape="circle"
              variant={i === index ? "default" : "tonal"}
              status={i === index ? "primary" : "default"}
              aria-label={`Go to page ${i + 1}`}
              onClick={() => to(i)}
            >
              {i + 1}
            </CButton>
          ))}
        </div>
      )}
    >
      {photos.map(src => (
        <CCarousel.Item key={src}>
          <CImage src={src} alt="" width="100%" height="100%" objectFit="cover" previewDisabled style={{ pointerEvents: "none" }} />
        </CCarousel.Item>
      ))}
    </CCarousel>
  );
}
