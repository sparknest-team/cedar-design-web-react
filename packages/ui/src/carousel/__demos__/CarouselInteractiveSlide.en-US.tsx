import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselInteractiveSlide() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCarousel aria-label="Carousel with interactive slides" height={128} keyboard draggable loop={false}>
        <CCarousel.Item>
          <label style={{ display: "inline-grid", gap: 4, padding: 12 }}>
            Booking note
            <CInput defaultValue="Window seat" />
          </label>
        </CCarousel.Item>
        <CCarousel.Item>Review itinerary</CCarousel.Item>
        <CCarousel.Item>Ready to depart</CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
