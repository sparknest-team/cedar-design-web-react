import { useEffect, useRef, useState } from "react";

const stops = ["Estuary", "Harbour", "Lighthouse"];

export default function CarouselDragLayout() {
  const [visible, setVisible] = useState(1);
  const [page, setPage] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function resizeDuringDrag() {
    if (visible !== 1) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setVisible(2), 500);
  }

  return (
    <section>
      <CButton onClick={() => {
        clearTimeout(timer.current);
        setVisible(1);
        setPage(1);
      }}>Reset carousel</CButton>
      <p role="status">Current page {page} · Slides per view {visible}</p>
      <CCarousel aria-label="Route preview" draggable value={page} onValueChange={setPage} height={110}
        slidesPerView={visible} showArrow="never" indicator={false} onPointerDownCapture={resizeDuringDrag}>
        {stops.map(stop => (
          <CCarousel.Item key={stop} style={{ display: "grid", placeItems: "center", padding: 12, userSelect: "none" }}>
            {stop}
          </CCarousel.Item>
        ))}
      </CCarousel>
    </section>
  );
}
