import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeRangeExample() {
  const [range, setRange] = useState<TimeRangeModelValue>();
  return <CTimeRange value={range} onValueChange={setRange} style={{ width: 252 }} clearable />;
}
