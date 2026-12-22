import { useState } from "react";

const sources = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

export default function Autoplay() {
  const [current, setCurrent] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [changes, setChanges] = useState(0);

  return (
    <section className="carousel-autoplay-demo">
      <CCheckbox checked={playing} onValueChange={v => setPlaying(v === true)}>自动播放</CCheckbox>
      <p role="status">当前页：{current}；切换次数：{changes}</p>
      <CCarousel
        value={current}
        onValueChange={setCurrent}
        height="180px"
        autoPlay={playing ? 2000 : false}
        onFocus={() => setPlaying(false)}
        onChange={() => setChanges(count => count + 1)}
      >
        {sources.map((source, index) => (
          <CCarousel.Item key={source}>
            <CImage
              src={source}
              alt={`示例图片 ${index + 1}`}
              width="100%"
              height="100%"
              objectFit="cover"
              previewDisabled
              style={{ pointerEvents: "none" }}
            />
          </CCarousel.Item>
        ))}
      </CCarousel>
    </section>
  );
}
