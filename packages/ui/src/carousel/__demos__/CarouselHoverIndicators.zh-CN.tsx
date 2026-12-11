import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselHoverIndicators() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCarousel aria-label="悬停切页" height={128} trigger="hover" showArrow="never" indicatorType="line" keyboard>
        <CCarousel.Item>启程</CCarousel.Item>
        <CCarousel.Item>到达</CCarousel.Item>
        <CCarousel.Item>返程</CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
