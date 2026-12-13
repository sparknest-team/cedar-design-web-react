const photos = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

export default function PageIndicators() {
  return (
    <CCarousel aria-label="照片轮播"
      renderIndicator={({ length, slideNumber, to }) => (
      <div style={{ position: "absolute", bottom: 10, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 4 }}>
        {Array.from({ length }, (_, index) => {
          const page = index + 1;
          return (
            <CButton key={page} size="xs" shape="circle"
              variant={page === slideNumber ? "default" : "tonal"} status={page === slideNumber ? "primary" : "default"}
              aria-label={`跳转到第 ${page} 页`} onClick={() => to(page)}>
              {page}
            </CButton>
          );
        })}
      </div>
    )} style={{ width: 600, height: 240 }}>
      {photos.map(src => (
        <CCarousel.Item key={src}>
          <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
        </CCarousel.Item>
      ))}
    </CCarousel>
  );
}
