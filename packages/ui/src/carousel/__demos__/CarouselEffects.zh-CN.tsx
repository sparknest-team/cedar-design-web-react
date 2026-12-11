import { useState } from "react";
import type { CarouselEffect } from "@cedar-design/ui-react/carousel";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselEffects() {
  const [effect, setEffect] = useState<CarouselEffect>("slide");
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <div>
          <span>切换效果</span>{" "}
          <CRadio.Group aria-label="切换效果" value={effect} onChange={value => setEffect(value as CarouselEffect)}>
            <CRadio value="slide">滑动</CRadio>
            <CRadio value="fade">淡入淡出</CRadio>
            <CRadio value="card">卡片</CRadio>
          </CRadio.Group>
        </div>
        <CCarousel aria-label="轮播过渡效果" height={128} effect={effect} moveSpeed={320} transitionTimingFunction="ease-in-out" keyboard>
          <CCarousel.Item>启程</CCarousel.Item>
          <CCarousel.Item>到达</CCarousel.Item>
          <CCarousel.Item>返程</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
