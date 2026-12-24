# 发货清单

```tsx
import { useState } from "react";

export default function ShipmentManifest() {
  const [repeat, setRepeat] = useState(true);
  return (
    <>
      <CCheckbox checked={repeat} onValueChange={checked => setRepeat(checked === true)}>
        重复水印
      </CCheckbox>
      <CWatermark content="内部预览" repeat={repeat} style={{ minHeight: 180 }}>
        <h3>发货清单</h3>
      </CWatermark>
    </>
  );
}
```
