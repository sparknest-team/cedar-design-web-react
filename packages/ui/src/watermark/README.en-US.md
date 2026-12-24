# Shipment manifest

```tsx
import { useState } from "react";

export default function ShipmentManifest() {
  const [repeat, setRepeat] = useState(true);
  return (
    <>
      <CCheckbox checked={repeat} onValueChange={checked => setRepeat(checked === true)}>
        Repeat watermark
      </CCheckbox>
      <CWatermark content="Internal preview" repeat={repeat} style={{ minHeight: 180 }}>
        <h3>Shipment manifest</h3>
      </CWatermark>
    </>
  );
}
```
