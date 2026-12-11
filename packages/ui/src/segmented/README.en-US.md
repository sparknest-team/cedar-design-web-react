# Reporting period

```tsx
import { useState } from "react";
import { type SegmentedValue } from "@cedar-design/ui-react/segmented";

export default function ReportingPeriod() {
  const [period, setPeriod] = useState<SegmentedValue>("Week");
  const [vertical, setVertical] = useState(false);
  return (
    <div>
      <label>
        <input type="checkbox" checked={vertical} onChange={event => setVertical(event.target.checked)} />
        Stack options vertically
      </label>
      <CSegmented
        aria-label="Reporting period"
        name="period"
        value={period}
        onChange={setPeriod}
        orientation={vertical ? "vertical" : "horizontal"}
        options={["Day", "Week", "Month"]}
      />
    </div>
  );
}
```

Use `onValueChange(value)` to receive a selection proposal. Then `onChange(value, event)` receives the same value and the native event. In controlled mode, the caller decides whether to accept the proposal. Activating the selected option, a disabled option, or a read-only control produces no proposal.
