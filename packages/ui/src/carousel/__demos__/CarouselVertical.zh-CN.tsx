import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselVertical() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCarousel aria-label="垂直行程" height={128} orientation="vertical" keyboard draggable loop={false} indicatorType="line" indicatorPosition="right">
        <CCarousel.Item>启程</CCarousel.Item>
        <CCarousel.Item>到达</CCarousel.Item>
        <CCarousel.Item>返程</CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
