import { useState } from "react";

const directory = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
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
        aria-label="设置评审员"
        options={findPeople}
        value={reviewers}
        onValueChange={setReviewers}
        multiple
        clearable
        searchDelay={140}
      />
      <div aria-live="polite">
        已提交: <CPeopleSelect isLabel multiple value={reviewers} options={directory} emptyText="暂无评审员" />
      </div>
    </CSpace>
  );
}
