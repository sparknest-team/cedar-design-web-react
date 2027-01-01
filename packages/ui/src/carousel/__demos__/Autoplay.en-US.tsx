import { useState } from "react";

const sources = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
  "https://cedar.show/vue/cat3.jpg",
];

export default function Autoplay() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [changes, setChanges] = useState(0);

  return (
    <section className="carousel-autoplay-demo">
      <CCheckbox checked={playing} onChange={v => setPlaying(v === true)}>Autoplay</CCheckbox>
      <p role="status">Current index: {current}; Changes: {changes}</p>
      <CCarousel
        value={current}
        height="180px"
        autoPlay={playing ? 2000 : false}
        onFocus={() => setPlaying(false)}
        onChange={(next) => {
          setCurrent(next);
          setChanges(count => count + 1);
        }}
      >
        {sources.map((source, index) => (
          <CCarousel.Item key={source}>
            <CImage
              src={source}
              alt={`Demo image ${index + 1}`}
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
