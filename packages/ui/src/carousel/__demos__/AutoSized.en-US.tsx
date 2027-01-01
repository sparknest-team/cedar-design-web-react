import { useState } from "react";

export default function AutoSized() {
  const [current, setCurrent] = useState(0);
  const [changes, setChanges] = useState(0);
  const [wider, setWider] = useState(false);
  const [compact, setCompact] = useState(false);
  const [extra, setExtra] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [reversed, setReversed] = useState(false);

  const items = empty ? [] : [140, 220, 180, 260, ...(extra ? [200] : [])];
  const widths = (reversed ? [...items].reverse() : items).map(
    width => width + (wider ? 80 : 0),
  );

  return (
    <section className="auto-sized-demo">
      <CCheckbox checked={wider} onChange={v => setWider(v === true)}>Wider cards</CCheckbox>
      <CCheckbox checked={compact} onChange={v => setCompact(v === true)}>300px viewport</CCheckbox>
      <CCheckbox checked={extra} onChange={v => setExtra(v === true)}>Extra card</CCheckbox>
      <CCheckbox checked={empty} onChange={v => setEmpty(v === true)}>Empty</CCheckbox>
      <CCheckbox checked={reversed} onChange={v => setReversed(v === true)}>Reverse cards</CCheckbox>
      <p role="status">Current index: {current} · Changes: {changes}</p>
      <CCarousel
        value={current}
        slidesPerView="auto"
        spaceBetween={12}
        style={{ width: compact ? "300px" : "100%" }}
        height="180px"
        centeredSlides
        draggable
        onChange={(next) => {
          setCurrent(next);
          setChanges(count => count + 1);
        }}
      >
        {widths.map(width => (
          <CCarousel.Item key={width} style={{ width: `${width}px` }}>
            <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#e0e7ff", color: "#312e81" }}>
              {width}px
            </div>
          </CCarousel.Item>
        ))}
      </CCarousel>
    </section>
  );
}
