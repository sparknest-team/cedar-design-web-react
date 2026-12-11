import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselPlaybackLifecycle() {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [current, setCurrent] = useState(1);
  const [changes, setChanges] = useState(0);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <CCheckbox checked={playing} onChange={value => setPlaying(value === true)}>自动播放</CCheckbox>
          <CCheckbox checked={visible} onChange={value => setVisible(value === true)}>显示轮播</CCheckbox>
          <CCheckbox checked={mounted} onChange={value => setMounted(value === true)}>挂载轮播</CCheckbox>
        </div>
        <output aria-live="polite">当前页 {current} · 切页次数 {changes}</output>
        <div hidden={!visible}>
          {mounted && (
            <CCarousel aria-label="生命周期轮播" height={128} value={current} onValueChange={setCurrent} keyboard moveSpeed={600} autoPlay={playing ? { interval: 1200 } : false} onChange={() => setChanges(total => total + 1)}>
              <CCarousel.Item>启程</CCarousel.Item>
              <CCarousel.Item>到达</CCarousel.Item>
              <CCarousel.Item>返程</CCarousel.Item>
            </CCarousel>
          )}
        </div>
      </section>
    </CConfigProvider>
  );
}
