import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CoastalStops() {
  const stops = ["河口", "港湾", "灯塔", "海滩"];
  const [playing, setPlaying] = useState(false);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div>
        <CCheckbox checked={playing} onValueChange={value => setPlaying(value === true)}>自动预览站点</CCheckbox>
        <CCarousel autoPlay={playing && { interval: 3000 }} aria-label="海岸站点" slidesPerView={2} spaceBetween="calc(4% + 8px)" keyboard height={120}>
          {stops.map(stop => (
            <CCarousel.Item key={stop}>
              <div style={{ padding: 16, height: "100%", background: "Canvas", color: "CanvasText", border: "1px solid currentColor", boxSizing: "border-box" }}>{stop}</div>
            </CCarousel.Item>
          ))}
        </CCarousel>
      </div>
    </CConfigProvider>
  );
}
