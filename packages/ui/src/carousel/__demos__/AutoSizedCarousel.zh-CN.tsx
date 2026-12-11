import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const cards = [
  { name: "出发", size: 96 },
  { name: "到站", size: 135 },
  { name: "返程", size: 174 },
];

export default function AutoSizedCarousel() {
  const [vertical, setVertical] = useState(false);
  const [larger, setLarger] = useState(false);

  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="滑块自动尺寸">
        <CCheckbox checked={vertical} onChange={value => setVertical(value === true)}>纵向轮播</CCheckbox>{" "}
        <CCheckbox checked={larger} onChange={value => setLarger(value === true)}>增大卡片</CCheckbox>
        <CCarousel aria-label="可变尺寸行程" orientation={vertical ? "vertical" : "horizontal"} height={220}
          slidesPerView="auto" spaceBetween={12} centeredSlides loop={false} keyboard draggable style={{ maxWidth: 360 }}
          previousButtonAriaLabel="上一站" nextButtonAriaLabel="下一站">
          {cards.map(({ name, size }) => {
            const dimension = size + (larger ? 32 : 0);
            return <CCarousel.Item key={name} style={vertical ? { height: dimension } : { width: dimension }}>
              <div style={{ height: "100%", display: "grid", placeItems: "center", background: "Canvas", color: "CanvasText",
                border: "1px solid currentColor", boxSizing: "border-box" }}>{name} {dimension}px</div>
            </CCarousel.Item>;
          })}
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
