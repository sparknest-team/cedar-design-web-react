import { type ComponentRef, useRef, useState } from "react";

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

export default function LoadDirectoryPeople() {
  const field = useRef<ComponentRef<typeof CPeopleSelect>>(null);
  const [value, setValue] = useState<string | string[] | null>("lin");
  const [status, setStatus] = useState("");
  return (
    <CSpace direction="column" size={8}>
      <CPeopleSelect
        ref={field}
        value={value}
        onValueChange={setValue}
        options={findPeople}
        aria-label="值班联系人"
        searchDelay={140}
        onLoadError={() => setStatus("通讯录加载失败")}
        onSearch={() => setStatus("")}
      />
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={() => field.current?.focus()}>聚焦通讯录</CButton>
        <CButton size="sm" variant="outline" onClick={() => { setStatus(""); void field.current?.refresh(); }}>
          刷新通讯录
        </CButton>
      </CSpace>
      <output aria-live="polite">{status || directory.find((person) => person.value === value)?.label}</output>
    </CSpace>
  );
}
