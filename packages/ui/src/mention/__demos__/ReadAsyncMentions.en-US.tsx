import { useState } from "react";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

function searchPeople(query: string, { signal }: { signal: AbortSignal }) {
  signal.throwIfAborted();
  return new Promise<typeof people>((resolve, reject) => {
    const queryText = query.toLowerCase();
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve(people.filter((person) => person.value.includes(queryText) || person.label.toLowerCase().includes(queryText)));
    }, queryText === "a" ? 650 : 230);
    function abort() {
      window.clearTimeout(timer);
      reject(signal.reason);
    }
    signal.addEventListener("abort", abort, { once: true });
  });
}

export default function ReadAsyncMentions() {
  const [reading, setReading] = useState(false);
  const [message, setMessage] = useState<string | null>("@[lin] ");
  return (
    <CSpace direction="column" size={8}>
      <CCheckbox checked={reading} onValueChange={(next) => setReading(next === true)}>
        Reading mode
      </CCheckbox>
      <CMention
        type="textarea"
        atomic
        aria-label="Handover note"
        options={searchPeople}
        minSearchLength={1}
        value={message}
        onValueChange={setMessage}
        readPretty={reading}
        fallbackOption={(id) => (id === "lin" ? { label: "Lin Chen" } : undefined)}
      />
      <output aria-live="polite">{message}</output>
    </CSpace>
  );
}
