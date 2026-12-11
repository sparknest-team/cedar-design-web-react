# 发货清单

```tsx
import { useState } from "react";

export default function ShipmentManifest() {
  const [repeat, setRepeat] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={repeat} onChange={event => setRepeat(event.target.checked)} />
        重复水印
      </label>
      <CWatermark content="内部预览" repeat={repeat} style={{minHeight: 180}}>
        <h3>发货清单</h3>
      </CWatermark>
    </>
  );
}
```
