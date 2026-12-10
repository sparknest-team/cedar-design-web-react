import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselPauseOnHover() {
  const [playing, setPlaying] = useState(false);
  const [pause, setPause] = useState(true);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <CCheckbox checked={playing} onChange={value => setPlaying(value === true)}>Start playback</CCheckbox>{" "}
        <CCheckbox checked={pause} onChange={value => setPause(value === true)}>Pause on hover</CCheckbox>
        <CCarousel aria-label="Carousel that pauses on hover" height={128} autoPlay={playing ? { interval: 1500, hoverToPause: pause } : false} keyboard>
          <CCarousel.Item>Departure</CCarousel.Item>
          <CCarousel.Item>Arrival</CCarousel.Item>
          <CCarousel.Item>Return</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
