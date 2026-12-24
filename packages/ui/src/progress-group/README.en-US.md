# ProgressGroup

```tsx
import { useState } from "react";

export default function StorageUsage() {
  const [circle, setCircle] = useState(false);
  const [includeBackup, setIncludeBackup] = useState(false);
  const items = [
    { label: "Documents", value: 40, color: "#387ca6" },
    { label: "Photos", value: 35, color: "#3f9671" },
    ...(includeBackup ? [{label: "Backup", value: 45, color: "#ad7545"}] : []),
  ];
  return <section>
    <CCheckbox checked={circle} onValueChange={value => setCircle(value === true)}>Circular view</CCheckbox>
    <CCheckbox checked={includeBackup} onValueChange={value => setIncludeBackup(value === true)}>Include backup</CCheckbox>
    <CProgressGroup aria-label="Storage usage" items={items} mode={circle ? "circle" : "line"} showText
      renderTooltip={({item}) => item.label + " · " + item.percent + "% requested, " + item.displayPercent + "% shown"}/>
  </section>;
}
```

[API reference](API.en-US.md)
