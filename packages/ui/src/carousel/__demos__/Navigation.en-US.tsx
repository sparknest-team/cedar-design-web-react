const photos = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

const slides = photos.map(src => (
  <CCarousel.Item key={src}>
    <CImage src={src} alt="" width="100%" height="100%" objectFit="cover" previewDisabled style={{ pointerEvents: "none" }} />
  </CCarousel.Item>
));

export default function Navigation() {
  return (
    <div>
      <h4 style={{ margin: "0 0 8px" }}>Always</h4>
      <CCarousel showArrow="always" style={{ width: 600, height: 200, marginBottom: 20 }}>
        {slides}
      </CCarousel>
      <h4 style={{ margin: "0 0 8px" }}>Hover</h4>
      <CCarousel showArrow="hover" style={{ width: 600, height: 200 }}>
        {slides}
      </CCarousel>
    </div>
  );
}
