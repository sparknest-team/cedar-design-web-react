import { useState } from "react";

const devices = [
  { value: 1, label: "Device" },
  { value: 2, label: "Device" },
  { value: 3, label: "Spare device" },
];

export default function SelectDistinctValues() {
  const [ids, setIds] = useState<number[]>([1, 2]);
  return (
    <CSpace direction="column">
      <CSelect
        aria-label="Select device"
        placeholder="Select device"
        multiple
        filterable
        clearable
        options={devices}
        value={ids}
        onValueChange={next => setIds(Array.isArray(next) ? next.filter(id => typeof id === "number") : [])}
      />
      <span>Selected ID: {ids.join(", ") || "None"}</span>
    </CSpace>
  );
}
