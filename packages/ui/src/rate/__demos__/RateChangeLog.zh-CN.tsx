import { useState } from "react";

export default function RateChangeLog() {
  const [changes, setChanges] = useState<number[]>([]);
  return (
    <section>
      <CRate aria-label="已记录的评分" defaultValue={2} onChange={next => {
        if (next !== null) setChanges(previous => [...previous, next]);
      }} />
      <output aria-live="polite">{changes.length ? changes.join(" → ") : "暂无评分记录"}</output>
    </section>
  );
}
