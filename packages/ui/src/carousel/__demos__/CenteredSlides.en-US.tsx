export default function CenteredSlides() {
  return (
    <CCarousel aria-label="Centered carousel" style={{ height: 160 }} centeredSlides slidesPerView={1.5} spaceBetween={10}>
      {[1, 2, 3, 4, 5].map(slide => (
        <CCarousel.Item key={slide}>
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center",
            background: "#4a90d9", color: "#fff", fontSize: 24, fontWeight: "bold" }}>
            {slide}
          </div>
        </CCarousel.Item>
      ))}
    </CCarousel>
  );
}
