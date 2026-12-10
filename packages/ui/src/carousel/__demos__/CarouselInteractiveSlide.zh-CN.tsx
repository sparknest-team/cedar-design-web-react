import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselInteractiveSlide() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCarousel aria-label="含交互内容的轮播" height={128} keyboard draggable loop={false}>
        <CCarousel.Item>
          <label style={{ display: "inline-grid", gap: 4, padding: 12 }}>
            预订备注
            <CInput defaultValue="靠窗座位" />
          </label>
        </CCarousel.Item>
        <CCarousel.Item>核对行程</CCarousel.Item>
        <CCarousel.Item>准备出发</CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
