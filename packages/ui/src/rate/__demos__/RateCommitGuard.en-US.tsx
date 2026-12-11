import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function RateCommitGuard() {
  const [score, setScore] = useState<number | null>(3);
  const [message, setMessage] = useState("");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section>
        <CRate aria-label="Edit rating" value={score} onValueChange={setScore}
          editMode="click" allowHalf clearable emptyValue={null} emptyText="Unrated"
          beforeCommit={({ value }) => {
            const allowed = value === null || value >= 2;
            setMessage(allowed ? "" : "Choose at least 2 points or clear the rating.");
            return allowed;
          }} />
        <output aria-live="polite">Saved score {score ?? "Unrated"}</output>
        <p role="status">{message}</p>
      </section>
    </CConfigProvider>
  );
}
