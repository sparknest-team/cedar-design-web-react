# Progress

```tsx
import { useState } from "react";

export default function UploadProgress() {
  const [percent, setPercent] = useState(40);
  const [waiting, setWaiting] = useState(false);
  const [large, setLarge] = useState(false);
  return <section>
    <div>
      <span>Upload progress</span>
      <CSlider min={0} max={100} value={percent} aria-label="Upload progress"
        onValueChange={value => { if (typeof value === "number") setPercent(value); }}/>
    </div>
    <CCheckbox checked={waiting} onValueChange={value => setWaiting(value === true)}>Waiting for upload size</CCheckbox>
    <CCheckbox checked={large} onValueChange={value => setLarge(value === true)}>Enlarge indicator</CCheckbox>
    <div style={{fontSize: large ? 24 : 16}}>
      <CProgress style={{fontSize: "inherit"}} size="4em" strokeWidth="0.25em" aria-label="Upload progress" mode="circle" percent={percent} indeterminate={waiting}
        color={{"0%": "#267ba5", "100%": "#22aa77"}}/>
    </div>
  </section>;
}
```

[API reference](API.en-US.md)
