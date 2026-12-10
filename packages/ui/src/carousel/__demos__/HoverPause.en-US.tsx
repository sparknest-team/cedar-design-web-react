const photos = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

export default function HoverPause() {
  return (
    <CCarousel aria-label="Photo carousel" autoPlay={{ interval: 2000, hoverToPause: true }} style={{ width: 600, height: 240 }}>
      {photos.map(src => (
        <CCarousel.Item key={src}>
          <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", pointerEvents: "none" }} />
        </CCarousel.Item>
      ))}
    </CCarousel>
  );
}
