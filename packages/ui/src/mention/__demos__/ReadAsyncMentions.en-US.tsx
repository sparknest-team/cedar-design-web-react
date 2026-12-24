import { useState } from "react";

const people = [
  { value: "xiaoming", label: "Alex" },
  { value: "lisi", label: "Sam Lee" },
];

const fallbackOption = (value: string | number | boolean) =>
  value === "shuai.meng" ? { label: "Shuai Meng" } : undefined;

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
    const timer = setTimeout(finish, 500);
    const cancel = () => {
      clearTimeout(timer);
      resolve([]);
    };
    if (signal.aborted) cancel();
    else signal.addEventListener("abort", cancel, { once: true });
  });
}

export default function ReadAsyncMentions() {
  const [content, setContent] = useState<string | null>("Contact @[shuai.meng]");
  const [readPretty, setReadPretty] = useState(false);

  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p>Select @xiaoming, search @lisi, then switch to reading mode.</p>
      <CMention
        value={content}
        onValueChange={setContent}
        atomic
        type="textarea"
        options={searchPeople}
        fallbackOption={fallbackOption}
        readPretty={readPretty}
        aria-label="Asynchronous mentions"
      />
      <div>
        <CButton onClick={() => setReadPretty((prev) => !prev)}>
          {readPretty ? "Edit" : "Read"}
        </CButton>
      </div>
      <div>
        Model: <code data-mention-model>{content}</code>
      </div>
    </CSpace>
  );
}
