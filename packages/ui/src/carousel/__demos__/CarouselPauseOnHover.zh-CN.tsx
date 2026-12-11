import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselPauseOnHover() {
  const [playing, setPlaying] = useState(false);
  const [pause, setPause] = useState(true);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <CCheckbox checked={playing} onChange={value => setPlaying(value === true)}>开始播放</CCheckbox>{" "}
        <CCheckbox checked={pause} onChange={value => setPause(value === true)}>悬停暂停</CCheckbox>
        <CCarousel aria-label="悬停暂停的轮播" height={128} autoPlay={playing ? { interval: 1500, hoverToPause: pause } : false} keyboard>
          <CCarousel.Item>启程</CCarousel.Item>
          <CCarousel.Item>到达</CCarousel.Item>
          <CCarousel.Item>返程</CCarousel.Item>
        </CCarousel>
      </section>
    </CConfigProvider>
  );
}
