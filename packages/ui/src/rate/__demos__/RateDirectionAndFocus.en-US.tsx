import { useState } from "react";

export default function RateDirectionAndFocus() {
  const [score, setScore] = useState<number | null>(2.5);
  return (
    <CSpace direction="column">
      <p>
        Tab focus. Arrow keys change the rating by half a point; Home resets to
        zero, End selects the maximum score. Click the current score again to
        clear it.
      </p>
      <CRate
        value={score}
        onValueChange={setScore}
        allowHalf
        clearable
        aria-label="Service rating"
      />
      <span>Current rating: {score}</span>
      <CRate defaultValue={3} readOnly aria-label="Read-only rating" />
      <CRate defaultValue={3} disabled aria-label="Disable rating" />
    </CSpace>
  );
}
