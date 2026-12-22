const photos = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

export default function Trigger() {
  return (
    <CCarousel style={{ width: 600, height: 240 }} trigger="hover">
      {photos.map(src => (
        <CCarousel.Item key={src}>
          <CImage src={src} alt="" width="100%" height="100%" objectFit="cover" previewDisabled style={{ pointerEvents: "none" }} />
        </CCarousel.Item>
      ))}
    </CCarousel>
  );
}
