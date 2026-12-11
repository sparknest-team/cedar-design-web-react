import { useState } from "react";
import type { SegmentedValue } from "@cedar-design/ui-react/segmented";

export default function SegmentedControlled() {
  const [accept, setAccept] = useState(false);
  const [value, setValue] = useState<SegmentedValue>("day");
  const [events, setEvents] = useState<string[]>([]);
  const options = [
    { value: "day", label: "按天" }, { value: "week", label: "按周" },
    { value: "month", label: "按月", disabled: true },
  ];
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CCheckbox checked={accept} onValueChange={next => setAccept(next === true)}>接受新值</CCheckbox>
      <CSegmented value={value} aria-label="报告周期" options={options}
        onValueChange={next => {
          setEvents(["提议 " + next]);
          if (accept) setValue(next);
        }}
        onChange={next => setEvents(values => [...values, "改动 " + next])} />
      <output aria-live="polite">{events.join(" → ")}</output>
    </CSpace>
  );
}
