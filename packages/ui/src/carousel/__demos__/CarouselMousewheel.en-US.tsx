import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselMousewheel() {
  const [wheel, setWheel] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <CCheckbox checked={wheel} onChange={value => setWheel(value === true)}>Enable wheel navigation</CCheckbox>
        <CCarousel aria-label="Wheel-controlled itinerary" height={128} mousewheel={wheel} loop={false} keyboard>
          <CCarousel.Item>Departure</CCarousel.Item>
          <CCarousel.Item>Arrival</CCarousel.Item>
          <CCarousel.Item>Return</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
