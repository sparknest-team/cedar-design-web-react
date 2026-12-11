import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselAutoPlay() {
  const [playing, setPlaying] = useState(false);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <CCheckbox checked={playing} onChange={value => setPlaying(value === true)}>自动播放</CCheckbox>
        <CCarousel aria-label="定时播放行程" height={128} autoPlay={playing ? 1400 : false} loop={false} keyboard>
          <CCarousel.Item>启程</CCarousel.Item>
          <CCarousel.Item>到达</CCarousel.Item>
          <CCarousel.Item>返程</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
