import { useState } from "react";

const people = [
  { value: "xiaoming", label: "Alex" },
  { value: "xiaohong", label: "Emma" },
  { value: "lisi", label: "Sam Lee" },
];

function searchPeople(query: string, { signal }: { signal: AbortSignal }) {
  return new Promise<typeof people>((resolve) => {
    const finish = () => {
      signal.removeEventListener("abort", cancel);
      const keyword = query.toLowerCase();
      resolve(
        people.filter(
          (person) =>
            person.value.includes(keyword) || person.label.toLowerCase().includes(keyword),
        ),
      );
    };
    const timer = setTimeout(
      finish,
      query.toLowerCase().startsWith("x") ? 1400 : 450,
    );
    const cancel = () => {
      clearTimeout(timer);
      resolve([]);
    };
    if (signal.aborted) cancel();
    else signal.addEventListener("abort", cancel, { once: true });
  });
}

export default function SearchMentionCandidates() {
  const [localValue, setLocalValue] = useState<string | null>("");
  const [remoteValue, setRemoteValue] = useState<string | null>("");
  const [autoValue, setAutoValue] = useState<string | null>("");

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p>
        Local options match ID or name. For remote search, quickly change @xi to
        @lisi to see loading and the latest results.
      </p>
      <CMention
        value={localValue}
        onValueChange={setLocalValue}
        atomic
        options={people}
        aria-label="Local people search"
      />
      <CMention
        value={remoteValue}
        onValueChange={setRemoteValue}
        atomic
        options={searchPeople}
        minSearchLength={2}
        aria-label="Remote people search"
      />
      <p>Automatically commit the only matching candidate.</p>
      <CMention
        value={autoValue}
        onValueChange={setAutoValue}
        atomic
        options={searchPeople}
        minSearchLength={2}
        searchDelay={250}
        autoCommitSingle
        aria-label="Commit single result"
      />
      <div>
        Local value: <code data-local-value>{localValue}</code>
      </div>
      <div>
        Remote value: <code data-remote-value>{remoteValue}</code>
      </div>
    </CSpace>
  );
}
