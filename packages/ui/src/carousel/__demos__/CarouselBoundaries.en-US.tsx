import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselBoundaries() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCarousel aria-label="One-way itinerary" height={128} loop={false} keyboard defaultValue={2} draggable>
        <CCarousel.Item>Departure</CCarousel.Item>
        <CCarousel.Item>Arrival</CCarousel.Item>
        <CCarousel.Item>Return</CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
