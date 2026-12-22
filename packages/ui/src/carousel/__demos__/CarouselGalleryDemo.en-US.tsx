import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CoastalStops() {
  const stops = ["Estuary", "Harbor", "Lighthouse", "Beach"];
  const [playing, setPlaying] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CCheckbox checked={playing} onValueChange={value => setPlaying(value === true)}>Automatically preview stops</CCheckbox>
        <CCarousel autoPlay={playing && { interval: 3000 }} aria-label="Coastal stops" slidesPerView={2} spaceBetween="calc(4% + 8px)" keyboard height={120}>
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
