const photos = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

const slides = photos.map(src => (
  <CCarousel.Item key={src}>
    <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
  </CCarousel.Item>
));

export default function NavigationArrows() {
  return (
    <div>
      <h4 style={{ margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 600, lineHeight: 1.25 }}>始终显示</h4>
      <CCarousel aria-label="始终显示" showArrow="always" style={{ width: 600, height: 200, marginBottom: 20 }}>
        {slides}
      </CCarousel>
      <h4 style={{ margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 600, lineHeight: 1.25 }}>悬停显示</h4>
      <CCarousel aria-label="悬停显示" showArrow="hover" style={{ width: 600, height: 200 }}>
        {slides}
      </CCarousel>
    </div>
  );
}
