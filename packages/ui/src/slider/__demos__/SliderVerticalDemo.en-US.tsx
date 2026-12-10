import { useState } from "react";

export default function SliderVerticalDemo() {
  const [value, setValue] = useState(50);
  const [pair, setPair] = useState<[number, number]>([7, 64]);
  return <section style={{ display: "flex", flexDirection: "column", gap: 16 }}>
    <CSpace justify="space-around">
      <div style={{ height: 300 }}>
        <CSlider orientation="vertical" aria-label="Vertical value" value={value}
          onValueChange={next => { if (typeof next === "number") setValue(next); }} />
      </div>
      <div style={{ height: 300 }}>
        <CSlider orientation="vertical" range showTooltip="always" ariaLabel={["Vertical minimum", "Vertical maximum"]}
          value={pair} onValueChange={next => { if (Array.isArray(next) && next.length === 2) setPair(next); }} />
      </div>
    </CSpace>
    <output aria-label="Vertical values">{value} / {pair[0]}–{pair[1]}</output>
  </section>;
}
