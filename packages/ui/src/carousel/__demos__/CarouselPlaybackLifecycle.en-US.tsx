import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CarouselPlaybackLifecycle() {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [current, setCurrent] = useState(1);
  const [changes, setChanges] = useState(0);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <CCheckbox checked={playing} onChange={value => setPlaying(value === true)}>Autoplay</CCheckbox>
          <CCheckbox checked={visible} onChange={value => setVisible(value === true)}>Show carousel</CCheckbox>
          <CCheckbox checked={mounted} onChange={value => setMounted(value === true)}>Mount carousel</CCheckbox>
        </div>
        <output aria-live="polite">Current slide {current} · Changes {changes}</output>
        <div hidden={!visible}>
          {mounted && (
            <CCarousel aria-label="Carousel lifecycle" height={128} value={current} onValueChange={setCurrent} keyboard moveSpeed={600} autoPlay={playing ? { interval: 1200 } : false} onChange={() => setChanges(total => total + 1)}>
              <CCarousel.Item>Departure</CCarousel.Item>
              <CCarousel.Item>Arrival</CCarousel.Item>
              <CCarousel.Item>Return</CCarousel.Item>
            </CCarousel>
          )}
        </div>
      </section>
    </CConfigProvider>
  );
}
