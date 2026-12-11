import { useRef, useState } from "react";
import type { CarouselInstance } from "@cedar-design/ui-react/carousel";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselChangeEvents() {
  const carouselRef = useRef<CarouselInstance>(null);
  const [change, setChange] = useState<{ next: number; previous: number; manual: boolean }>();
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <CButton onClick={() => carouselRef.current?.to(1, { event: false })}>静默回到首页</CButton>
        <CCarousel aria-label="事件记录轮播" height={128} ref={carouselRef} keyboard onChange={(next, previous, manual) => setChange({ next, previous, manual })}>
          <CCarousel.Item>启程</CCarousel.Item>
          <CCarousel.Item>到达</CCarousel.Item>
          <CCarousel.Item>返程</CCarousel.Item>
        </CCarousel>
        <output aria-live="polite">{change ? `${change.previous} → ${change.next} (${change.manual ? "手动" : "自动"})` : "暂无切页"}</output>
      </section>
    </CConfigProvider>
  );
}
