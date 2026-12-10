import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const cards = [
  { name: "Departure", size: 96 },
  { name: "Arrival", size: 135 },
  { name: "Return", size: 174 },
];

export default function AutoSizedCarousel() {
  const [vertical, setVertical] = useState(false);
  const [larger, setLarger] = useState(false);

  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Auto-sized slides">
        <CCheckbox checked={vertical} onChange={value => setVertical(value === true)}>Vertical carousel</CCheckbox>{" "}
        <CCheckbox checked={larger} onChange={value => setLarger(value === true)}>Larger cards</CCheckbox>
        <CCarousel aria-label="Variable-size itinerary" orientation={vertical ? "vertical" : "horizontal"} height={220}
          slidesPerView="auto" spaceBetween={12} centeredSlides loop={false} keyboard draggable style={{ maxWidth: 360 }}
          previousButtonAriaLabel="Previous stop" nextButtonAriaLabel="Next stop">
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
