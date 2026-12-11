import { useState } from "react";
import type { CarouselArrowType } from "@cedar-design/ui-react/carousel";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselArrowModes() {
  const [arrows, setArrows] = useState<CarouselArrowType>("always");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <div>
          <span>Show arrows</span>{" "}
          <CRadio.Group aria-label="Show arrows" value={arrows} onChange={value => setArrows(value as CarouselArrowType)}>
            <CRadio value="always">Always</CRadio>
            <CRadio value="hover">Hover or focus</CRadio>
            <CRadio value="never">Never</CRadio>
          </CRadio.Group>
        </div>
        <CCarousel aria-label="Carousel with configurable arrows" height={128} showArrow={arrows} keyboard>
          <CCarousel.Item>Departure</CCarousel.Item>
          <CCarousel.Item>Arrival</CCarousel.Item>
          <CCarousel.Item>Return</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
