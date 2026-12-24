# 统计数值

```tsx
import { useState } from "react";

export default function SalesTotal() {
  const [value, setValue] = useState(1234.5);
  return <section>
    <CStatistic title="今日销售额" value={value} prefix="¥" precision={2}
      showGroupSeparator tabularNums animation animationDuration={500}/>
    <CButton onClick={() => setValue(amount => amount + 100)}>增加一笔销售</CButton>
  </section>;
}
```

## 增长率动画

```tsx
import { useState } from "react";

export default function GrowthAnimation() {
  const [playing, setPlaying] = useState(false);
  const [origin, setOrigin] = useState(0);
  const [duration, setDuration] = useState(800);
  return (
    <fieldset>
      <legend>增长率动画</legend>
      <CStatistic title="月增长率" value={50.52} precision={2} suffix="%" tabularNums
        animation start={playing} valueFrom={origin} animationDuration={duration} />
      <label>动画起点 <CSelect aria-label="动画起点" value={origin} onValueChange={value => { if (typeof value === "number") setOrigin(value); }}>
        <COption value={0}>0%</COption>
        <COption value={20}>20%</COption>
      </CSelect></label>
      <label>动画时长 <CSelect aria-label="动画时长" value={duration} onValueChange={value => { if (typeof value === "number") setDuration(value); }}>
        <COption value={800}>800 ms</COption>
        <COption value={1600}>1600 ms</COption>
      </CSelect></label>
      <CButton onClick={() => setPlaying(value => !value)}>
        {playing ? "暂停增长率动画" : "播放增长率动画"}
      </CButton>
    </fieldset>
  );
}
```

[API 参考](API.zh-CN.md)
