import { useState } from "react";

const devices = [
  { value: 1, label: "设备" },
  { value: 2, label: "设备" },
  { value: 3, label: "备用设备" },
];

export default function SelectDistinctValues() {
  const [ids, setIds] = useState<number[]>([1, 2]);
  return (
    <CSpace direction="column">
      <CSelect
        aria-label="选择设备"
        placeholder="选择设备"
        multiple
        filterable
        clearable
        options={devices}
        value={ids}
        onValueChange={next => setIds(Array.isArray(next) ? next.filter(id => typeof id === "number") : [])}
      />
      <span>已选 ID：{ids.join(", ") || "无"}</span>
    </CSpace>
  );
}
