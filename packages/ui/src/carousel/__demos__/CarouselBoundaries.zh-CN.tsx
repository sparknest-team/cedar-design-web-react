import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselBoundaries() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCarousel aria-label="单程行程" height={128} loop={false} keyboard defaultValue={2} draggable>
        <CCarousel.Item>启程</CCarousel.Item>
        <CCarousel.Item>到达</CCarousel.Item>
        <CCarousel.Item>返程</CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
