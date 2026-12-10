import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselHoverIndicators() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCarousel aria-label="Hover to select a slide" height={128} trigger="hover" showArrow="never" indicatorType="line" keyboard>
        <CCarousel.Item>Departure</CCarousel.Item>
        <CCarousel.Item>Arrival</CCarousel.Item>
        <CCarousel.Item>Return</CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
