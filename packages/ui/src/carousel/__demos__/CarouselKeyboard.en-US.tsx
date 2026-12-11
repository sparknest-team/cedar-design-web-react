import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselKeyboard() {
  const [rtl, setRtl] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <CCheckbox checked={rtl} onChange={value => setRtl(value === true)}>Right to left</CCheckbox>
        <div dir={rtl ? "rtl" : "ltr"}>
          <CCarousel aria-label="Keyboard itinerary" height={128} keyboard loop={false}>
            <CCarousel.Item>Departure</CCarousel.Item>
            <CCarousel.Item>Arrival</CCarousel.Item>
            <CCarousel.Item>Return</CCarousel.Item>
          </CCarousel>
        </div>
      </section>
    </CConfigProvider>
  );
}
