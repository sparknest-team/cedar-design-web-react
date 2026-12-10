import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function TripPreview() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCarousel aria-label="Trip preview" keyboard loop={false} height={160}
        previousButtonAriaLabel="Previous stop" nextButtonAriaLabel="Next stop">
        <CCarousel.Item>Departure</CCarousel.Item>
        <CCarousel.Item>Arrival</CCarousel.Item>
        <CCarousel.Item>Return</CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
