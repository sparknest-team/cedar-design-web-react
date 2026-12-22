export default function CenteredSlides() {
  return (
    <CCarousel style={{ height: 160 }} slidesPerView={1.5} spaceBetween={10} centeredSlides>
      {[1, 2, 3, 4, 5].map(i => (
        <CCarousel.Item key={i}>
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#4a90d9",
              color: "#fff",
              fontSize: 24,
              fontWeight: "bold",
            }}
          >
            {i}
          </div>
        </CCarousel.Item>
      ))}
    </CCarousel>
  );
}
