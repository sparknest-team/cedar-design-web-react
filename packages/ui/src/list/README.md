# 待取包裹

点击倒序可更改包裹的显示顺序。

```tsx
import { useRef, useState } from "react";
import { type ListInstance } from "@cedar-design/ui-react/list";

const locations = ["前台", "南门", "东门"];
const parcels = Array.from({ length: 100 }, (_, index) => ({
  id: String(index + 1).padStart(3, "0"),
  location: locations[index % locations.length],
}));
const reversedParcels = [...parcels].reverse();

export default function PickupList() {
  const list = useRef<ListInstance>(null);
  const [reversed, setReversed] = useState(false);
  const [virtual, setVirtual] = useState(true);
  return (
    <div>
      <CCheckbox checked={virtual} onValueChange={checked => setVirtual(checked === true)}>虚拟滚动</CCheckbox>
      <CList ref={list} header="待取包裹" data={reversed ? reversedParcels : parcels}
        maxHeight={160} scrollbar={{ type: "track" }}
        virtualListProps={virtual ? { height: 160, estimatedSize: 40, itemKey: "id", buffer: 2 } : undefined}
        footer={<CSpace wrap size={8}>
          <CButton size="sm" onClick={() => setReversed(value => !value)}>倒序</CButton>
          <CButton size="sm" disabled={!virtual} onClick={() => list.current?.scrollIntoView({ key: "075", align: "top" })}>定位包裹 075</CButton>
        </CSpace>}
        renderItem={({ item }) => <CList.Item prefix={item.id}>{item.location}</CList.Item>} />
    </div>
  );
}
```
