import { useRef, useState } from "react";
import type { CarouselInstance } from "@cedar-design/ui-react/carousel";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselChangeEvents() {
  const carouselRef = useRef<CarouselInstance>(null);
  const [change, setChange] = useState<{ next: number; previous: number; manual: boolean }>();
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <CButton onClick={() => carouselRef.current?.to(1, { event: false })}>Return to first without a change event</CButton>
        <CCarousel aria-label="Carousel with an event log" height={128} ref={carouselRef} keyboard onChange={(next, previous, manual) => setChange({ next, previous, manual })}>
          <CCarousel.Item>Departure</CCarousel.Item>
          <CCarousel.Item>Arrival</CCarousel.Item>
          <CCarousel.Item>Return</CCarousel.Item>
        </CCarousel>
        <output aria-live="polite">{change ? `${change.previous} → ${change.next} (${change.manual ? "manual" : "automatic"})` : "No slide change yet"}</output>
      </section>
    </CConfigProvider>
  );
}
