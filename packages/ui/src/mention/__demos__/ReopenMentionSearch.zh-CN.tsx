import { useState } from "react";

const people = [
  { value: "ada", label: "小雅" },
  { value: "bob", label: "小博" },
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
      <p style={{ margin: 0 }}>输入 @bo 搜索小博。取消并重新打开编辑器，再输入 @ 即可重新看到两位成员。</p>
      <CMention
        editMode="click"
        atomic
        aria-label="通知成员"
        options={searchPeople}
        value={message}
        onValueChange={setMessage}
      />
      <output aria-live="polite">{message ?? ""}</output>
    </CSpace>
  );
}
