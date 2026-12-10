import { useState } from "react";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function MentionManualLoading() {
  const [message, setMessage] = useState<string | null>("");
  const [loading, setLoading] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={loading} onValueChange={(next) => setLoading(next === true)}>
        Show loading state
      </CCheckbox>
      <CMention
        loading={loading}
        options={people}
        aria-label="Team contact"
        placeholder="Type @ to find a teammate"
        value={message}
        onValueChange={setMessage}
      />
      <output aria-live="polite">{message}</output>
    </CSpace>
  );
}
