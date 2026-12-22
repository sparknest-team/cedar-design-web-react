import { useState } from "react";

export default function DecorativeDateHint() {
  const [hint, setHint] = useState(true);
  return (
    <section>
      <CCheckbox checked={hint} onValueChange={checked => setHint(checked === true)}>
        Float the date hint
      </CCheckbox>
      <CDate editMode="direct" hint={hint} placeholder="Pick a date" aria-label="Arrival date" />
    </section>
  );
}
