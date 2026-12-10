import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselCentered() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCarousel aria-label="Centered cards" height={128} slidesPerView={2} spaceBetween={12} centeredSlides keyboard loop={false} defaultValue={2} draggable>
        <CCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>Estuary</div></CCarousel.Item>
        <CCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>Harbor</div></CCarousel.Item>
        <CCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>Lighthouse</div></CCarousel.Item>
        <CCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>Beach</div></CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
