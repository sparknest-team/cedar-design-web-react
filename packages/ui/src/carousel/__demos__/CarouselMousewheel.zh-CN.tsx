import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselMousewheel() {
  const [wheel, setWheel] = useState(false);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <CCheckbox checked={wheel} onChange={value => setWheel(value === true)}>允许滚轮翻页</CCheckbox>
        <CCarousel aria-label="滚轮翻页行程" height={128} mousewheel={wheel} loop={false} keyboard>
          <CCarousel.Item>启程</CCarousel.Item>
          <CCarousel.Item>到达</CCarousel.Item>
          <CCarousel.Item>返程</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
