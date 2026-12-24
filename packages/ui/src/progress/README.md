# 进度条

```tsx
import { useState } from "react";

export default function UploadProgress() {
  const [percent, setPercent] = useState(40);
  const [waiting, setWaiting] = useState(false);
  const [large, setLarge] = useState(false);
  return <section>
    <div>
      <span>上传进度</span>
      <CSlider min={0} max={100} value={percent} aria-label="上传进度"
        onValueChange={value => { if (typeof value === "number") setPercent(value); }}/>
    </div>
    <CCheckbox checked={waiting} onValueChange={value => setWaiting(value === true)}>等待上传大小</CCheckbox>
    <CCheckbox checked={large} onValueChange={value => setLarge(value === true)}>放大进度环</CCheckbox>
    <div style={{fontSize: large ? 24 : 16}}>
      <CProgress style={{fontSize: "inherit"}} size="4em" strokeWidth="0.25em" aria-label="上传进度" mode="circle" percent={percent} indeterminate={waiting}
        color={{"0%": "#267ba5", "100%": "#22aa77"}}/>
    </div>
  </section>;
}
```

[API 参考](API.zh-CN.md)
