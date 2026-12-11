import { useState } from "react";

const people = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

function searchPeople(query: string, { signal }: { signal: AbortSignal }) {
  return new Promise<typeof people>((resolve, reject) => {
    signal.throwIfAborted();
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", abort);
      const keyword = query.toLowerCase();
      resolve(people.filter((person) => person.value.includes(keyword) || person.label.toLowerCase().includes(keyword)));
    }, 180);
    function abort() {
      window.clearTimeout(timer);
      reject(signal.reason);
    }
    signal.addEventListener("abort", abort, { once: true });
  });
}

export default function ReopenMentionSearch() {
  const [message, setMessage] = useState<string | null>(null);
  return (
    <CSpace direction="column" size={8}>
      <p style={{ margin: 0 }}>Type @bo to search for Bob. Cancel and reopen the editor, then type @ to see both people again.</p>
      <CMention
        editMode="click"
        atomic
        aria-label="Notify teammates"
        options={searchPeople}
        value={message}
        onValueChange={setMessage}
      />
      <output aria-live="polite">{message ?? ""}</output>
    </CSpace>
  );
}
