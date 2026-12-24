# Statistic

```tsx
import { useState } from "react";

export default function SalesTotal() {
  const [value, setValue] = useState(1234.5);
  return <section>
    <CStatistic title="Daily sales" value={value} prefix="¥" precision={2}
      showGroupSeparator tabularNums animation animationDuration={500}/>
    <CButton onClick={() => setValue(amount => amount + 100)}>Add a sale</CButton>
  </section>;
}
```

## Growth animation

```tsx
import { useState } from "react";

export default function GrowthAnimation() {
  const [playing, setPlaying] = useState(false);
  const [origin, setOrigin] = useState(0);
  const [duration, setDuration] = useState(800);
  return (
    <fieldset>
      <legend>Growth animation</legend>
      <CStatistic title="Monthly growth" value={50.52} precision={2} suffix="%" tabularNums
        animation start={playing} valueFrom={origin} animationDuration={duration} />
      <label>Starting value <CSelect aria-label="Starting value" value={origin} onValueChange={value => { if (typeof value === "number") setOrigin(value); }}>
        <COption value={0}>0%</COption>
        <COption value={20}>20%</COption>
      </CSelect></label>
      <label>Duration <CSelect aria-label="Duration" value={duration} onValueChange={value => { if (typeof value === "number") setDuration(value); }}>
        <COption value={800}>800 ms</COption>
        <COption value={1600}>1600 ms</COption>
      </CSelect></label>
      <CButton onClick={() => setPlaying(value => !value)}>
        {playing ? "Pause growth animation" : "Play growth animation"}
      </CButton>
    </fieldset>
  );
}
```

[API reference](API.en-US.md)
