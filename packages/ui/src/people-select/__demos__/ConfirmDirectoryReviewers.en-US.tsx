import { useState } from "react";

const directory = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

function findPeople(query: string, { signal }: { signal: AbortSignal }) {
  signal.throwIfAborted();
  const match = query.trim().toLowerCase();
  return new Promise<typeof directory>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve(directory.filter((person) => person.value.includes(match) || person.label.toLowerCase().includes(match)));
    }, match ? 320 : 150);
    function abort() {
      window.clearTimeout(timer);
      reject(signal.reason);
    }
    signal.addEventListener("abort", abort, { once: true });
  });
}

export default function ConfirmDirectoryReviewers() {
  const [reviewers, setReviewers] = useState<string | string[] | null>(["lin"]);
  return (
    <CSpace direction="column" size={8}>
      <CPeopleSelect
        editMode="click"
        aria-label="Set reviewers"
        options={findPeople}
        value={reviewers}
        onValueChange={setReviewers}
        multiple
        clearable
        searchDelay={140}
      />
      <div aria-live="polite">
        Committed reviewers: <CPeopleSelect isLabel multiple value={reviewers} options={directory} emptyText="No reviewers" />
      </div>
    </CSpace>
  );
}
