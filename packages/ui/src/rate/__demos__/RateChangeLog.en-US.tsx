import { useState } from "react";

export default function RateChangeLog() {
  const [changes, setChanges] = useState<number[]>([]);
  return (
    <section>
      <CRate aria-label="Logged rating" defaultValue={2} onChange={next => {
        if (next !== null) setChanges(previous => [...previous, next]);
      }} />
      <output aria-live="polite">{changes.length ? changes.join(" → ") : "No ratings logged yet"}</output>
    </section>
  );
}
