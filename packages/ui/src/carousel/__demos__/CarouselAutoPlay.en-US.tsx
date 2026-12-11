import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselAutoPlay() {
  const [playing, setPlaying] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <CCheckbox checked={playing} onChange={value => setPlaying(value === true)}>Autoplay</CCheckbox>
        <CCarousel aria-label="Timed itinerary" height={128} autoPlay={playing ? 1400 : false} loop={false} keyboard>
          <CCarousel.Item>Departure</CCarousel.Item>
          <CCarousel.Item>Arrival</CCarousel.Item>
          <CCarousel.Item>Return</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
