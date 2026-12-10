# Shipment manifest

```tsx
import { useState } from "react";

export default function ShipmentManifest() {
  const [repeat, setRepeat] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={repeat} onChange={event => setRepeat(event.target.checked)} />
        Repeat watermark
      </label>
      <CWatermark content="Internal preview" repeat={repeat} style={{minHeight: 180}}>
        <h3>Shipment manifest</h3>
      </CWatermark>
    </>
  );
}
```
