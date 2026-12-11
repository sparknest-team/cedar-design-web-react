import { useState } from "react";
import type { CarouselIndicatorType, CarouselIndicatorPosition } from "@cedar-design/ui-react/carousel";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselIndicatorModes() {
  const [type, setType] = useState<CarouselIndicatorType>("dot");
  const [position, setPosition] = useState<CarouselIndicatorPosition>("bottom");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <div>
          <span>Indicator style</span>{" "}
          <CRadio.Group aria-label="Indicator style" value={type} onChange={value => setType(value as CarouselIndicatorType)}>
            <CRadio value="dot">Dot</CRadio>
            <CRadio value="line">Line</CRadio>
            <CRadio value="slider">Slider</CRadio>
          </CRadio.Group>
        </div>{" "}
        <div>
          <span>Indicator position</span>{" "}
          <CRadio.Group aria-label="Indicator position" value={position} onChange={value => setPosition(value as CarouselIndicatorPosition)}>
            <CRadio value="bottom">Bottom</CRadio>
            <CRadio value="top">Top</CRadio>
            <CRadio value="left">Left</CRadio>
            <CRadio value="right">Right</CRadio>
            <CRadio value="outer">Outside</CRadio>
          </CRadio.Group>
        </div>
        <CCarousel aria-label="Indicator layout" height={128} indicatorType={type} indicatorPosition={position} showArrow="never">
          <CCarousel.Item>Departure</CCarousel.Item>
          <CCarousel.Item>Arrival</CCarousel.Item>
          <CCarousel.Item>Return</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
