# 报表周期

```tsx
import { useState } from "react";
import { type SegmentedValue } from "@cedar-design/ui-react/segmented";

export default function ReportingPeriod() {
  const [period, setPeriod] = useState<SegmentedValue>("周");
  const [vertical, setVertical] = useState(false);
  return (
    <div>
      <label>
        <input type="checkbox" checked={vertical} onChange={event => setVertical(event.target.checked)} />
        垂直排列
      </label>
      <CSegmented
        aria-label="报表周期"
        name="period"
        value={period}
        onChange={setPeriod}
        orientation={vertical ? "vertical" : "horizontal"}
        options={["日", "周", "月"]}
      />
    </div>
  );
}
```

使用 `onValueChange(value)` 接收选中值提议，随后 `onChange(value, event)` 会收到同一选中值和原生事件。受控模式由调用方决定是否提交提议。点击当前选项、禁用和只读时不提出新值。
