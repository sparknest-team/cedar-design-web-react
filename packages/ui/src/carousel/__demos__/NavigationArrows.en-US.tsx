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
      <h4 style={{ margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 600, lineHeight: 1.25 }}>Always</h4>
      <CCarousel aria-label="Always" showArrow="always" style={{ width: 600, height: 200, marginBottom: 20 }}>
        {slides}
      </CCarousel>
      <h4 style={{ margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 600, lineHeight: 1.25 }}>Hover</h4>
      <CCarousel aria-label="Hover" showArrow="hover" style={{ width: 600, height: 200 }}>
        {slides}
      </CCarousel>
    </div>
  );
}
