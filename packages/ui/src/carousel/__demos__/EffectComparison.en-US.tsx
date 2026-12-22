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

const scenes = [
  { effect: "fade", heading: "effect fade" },
  { effect: "card", heading: "effect card" },
] as const;

export default function EffectComparison() {
  return (
    <div className="demo-comparison" style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      {scenes.map(({ effect, heading }) => (
        <section key={effect} data-comparison-scene={`effect-${effect}`} style={{ minWidth: 0, maxWidth: "100%" }}>
          <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>{heading}</h4>
          <CCarousel effect={effect} style={{ height: 160 }}>{slides}</CCarousel>
        </section>
      ))}
    </div>
  );
}
