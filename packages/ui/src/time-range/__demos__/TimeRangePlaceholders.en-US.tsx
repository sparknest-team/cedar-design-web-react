import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeRangePlaceholders() {
  const [range, setRange] = useState<TimeRangeModelValue>();
  return <CTimeRange value={range} onValueChange={setRange} style={{ width: 280 }} placeholder={["Start time", "End time"]} clearable />;
}
