import { useState } from "react";
import type { CarouselArrowType } from "@cedar-design/ui-react/carousel";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselArrowModes() {
  const [arrows, setArrows] = useState<CarouselArrowType>("always");
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <div>
          <span>箭头显示</span>{" "}
          <CRadio.Group aria-label="箭头显示" value={arrows} onChange={value => setArrows(value as CarouselArrowType)}>
            <CRadio value="always">始终</CRadio>
            <CRadio value="hover">悬停或聚焦</CRadio>
            <CRadio value="never">隐藏</CRadio>
          </CRadio.Group>
        </div>
        <CCarousel aria-label="可切换箭头的轮播" height={128} showArrow={arrows} keyboard>
          <CCarousel.Item>启程</CCarousel.Item>
          <CCarousel.Item>到达</CCarousel.Item>
          <CCarousel.Item>返程</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
