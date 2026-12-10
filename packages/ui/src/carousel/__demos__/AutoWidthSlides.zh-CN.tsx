import { useState } from "react";

export default function AutoWidthSlides() {
  const [current, setCurrent] = useState(1);
  const [changes, setChanges] = useState(0);
  const [wider, setWider] = useState(false);
  const [compact, setCompact] = useState(false);
  const [extra, setExtra] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [reversed, setReversed] = useState(false);
  const widths = empty ? [] : [140, 220, 180, 260, ...(extra ? [200] : [])];
  if (reversed) widths.reverse();
  return (
    <section>
      <CCheckbox checked={wider} onChange={value => setWider(value === true)}>加宽卡片</CCheckbox>
      <CCheckbox checked={compact} onChange={value => setCompact(value === true)}>窄容器</CCheckbox>
      <CCheckbox checked={extra} onChange={value => setExtra(value === true)}>增加卡片</CCheckbox>
      <CCheckbox checked={empty} onChange={value => setEmpty(value === true)}>清空</CCheckbox>
      <CCheckbox checked={reversed} onChange={value => setReversed(value === true)}>反转卡片</CCheckbox>
      <p role="status">当前：{current} · 切换次数：{changes}</p>
      <CCarousel value={current} onValueChange={setCurrent} onChange={() => setChanges(count => count + 1)}
        height={180} style={{ width: compact ? 300 : "100%" }} slidesPerView="auto" spaceBetween={12} centeredSlides draggable>
        {widths.map(base => {
          const width = base + (wider ? 80 : 0);
          return (
            <CCarousel.Item key={width} style={{ width }}>
              <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#e0e7ff", color: "#312e81" }}>{width}px</div>
            </CCarousel.Item>
          );
        })}
      </CCarousel>
    </section>
  );
}
