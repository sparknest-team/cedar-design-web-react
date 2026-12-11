import { useState } from "react";
import type { SegmentedValue } from "@cedar-design/ui-react/segmented";

export default function SegmentedControlled() {
  const [accept, setAccept] = useState(false);
  const [value, setValue] = useState<SegmentedValue>("day");
  const [events, setEvents] = useState<string[]>([]);
  const options = [
    { value: "day", label: "Daily" }, { value: "week", label: "Weekly" },
    { value: "month", label: "Monthly", disabled: true },
  ];
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CCheckbox checked={accept} onValueChange={next => setAccept(next === true)}>Accept proposed values</CCheckbox>
      <CSegmented value={value} aria-label="Report period" options={options}
        onValueChange={next => {
          setEvents(["Proposal " + next]);
          if (accept) setValue(next);
        }}
        onChange={next => setEvents(values => [...values, "Change " + next])} />
      <output aria-live="polite">{events.join(" → ")}</output>
    </CSpace>
  );
}
