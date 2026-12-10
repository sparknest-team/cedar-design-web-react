import { useState } from "react";
import type { CarouselIndicatorType, CarouselIndicatorPosition } from "@cedar-design/ui-react/carousel";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselIndicatorModes() {
  const [type, setType] = useState<CarouselIndicatorType>("dot");
  const [position, setPosition] = useState<CarouselIndicatorPosition>("bottom");
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <div>
          <span>指示器样式</span>{" "}
          <CRadio.Group aria-label="指示器样式" value={type} onChange={value => setType(value as CarouselIndicatorType)}>
            <CRadio value="dot">圆点</CRadio>
            <CRadio value="line">短线</CRadio>
            <CRadio value="slider">滑块</CRadio>
          </CRadio.Group>
        </div>{" "}
        <div>
          <span>指示器位置</span>{" "}
          <CRadio.Group aria-label="指示器位置" value={position} onChange={value => setPosition(value as CarouselIndicatorPosition)}>
            <CRadio value="bottom">底部</CRadio>
            <CRadio value="top">顶部</CRadio>
            <CRadio value="left">左侧</CRadio>
            <CRadio value="right">右侧</CRadio>
            <CRadio value="outer">外部</CRadio>
          </CRadio.Group>
        </div>
        <CCarousel aria-label="指示器布局" height={128} indicatorType={type} indicatorPosition={position} showArrow="never">
          <CCarousel.Item>启程</CCarousel.Item>
          <CCarousel.Item>到达</CCarousel.Item>
          <CCarousel.Item>返程</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
