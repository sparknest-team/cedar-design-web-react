import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselVertical() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCarousel aria-label="Vertical itinerary" height={128} orientation="vertical" keyboard draggable loop={false} indicatorType="line" indicatorPosition="right">
        <CCarousel.Item>Departure</CCarousel.Item>
        <CCarousel.Item>Arrival</CCarousel.Item>
        <CCarousel.Item>Return</CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
