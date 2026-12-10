# MapSelect

通过 value 和 onValueChange 保存包含经纬度与地址的选择结果。示例从已保存的地址开始，可以清空或用外部按钮恢复。

```tsx
import { useState } from "react";

const delivery = { longitude: 121.55, latitude: 31.22, address: "上海市浦东新区" };

export default function DeliveryAddress() {
  const [place, setPlace] = useState<Record<string, unknown>>(delivery);
  return <section>
    <CMapSelect aria-label="交付地址" value={place} onValueChange={setPlace} showEditAddressButton clearable />
    <output>{String(place.address || "尚未选择地址")}</output>
    <button type="button" onClick={() => setPlace(delivery)}>恢复交付地址</button>
  </section>;
}
```
