import { useState } from "react";
import type { CarouselEffect } from "@cedar-design/ui-react/carousel";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselEffects() {
  const [effect, setEffect] = useState<CarouselEffect>("slide");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <div>
          <span>Transition effect</span>{" "}
          <CRadio.Group aria-label="Transition effect" value={effect} onChange={value => setEffect(value as CarouselEffect)}>
            <CRadio value="slide">Slide</CRadio>
            <CRadio value="fade">Fade</CRadio>
            <CRadio value="card">Card</CRadio>
          </CRadio.Group>
        </div>
        <CCarousel aria-label="Carousel transition effects" height={128} effect={effect} moveSpeed={320} transitionTimingFunction="ease-in-out" keyboard>
          <CCarousel.Item>Departure</CCarousel.Item>
          <CCarousel.Item>Arrival</CCarousel.Item>
          <CCarousel.Item>Return</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
