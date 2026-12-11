import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselCentered() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCarousel aria-label="居中卡片" height={128} slidesPerView={2} spaceBetween={12} centeredSlides keyboard loop={false} defaultValue={2} draggable>
        <CCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>河口</div></CCarousel.Item>
        <CCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>港湾</div></CCarousel.Item>
        <CCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>灯塔</div></CCarousel.Item>
        <CCarousel.Item><div style={{ border: "1px solid currentColor", padding: 12, height: "100%", boxSizing: "border-box" }}>沙滩</div></CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
