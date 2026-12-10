import { type ComponentRef, useRef, useState } from "react";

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
        aria-label="On-call contact"
        searchDelay={140}
        onLoadError={() => setStatus("Directory unavailable")}
        onSearch={() => setStatus("")}
      />
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={() => field.current?.focus()}>Focus directory</CButton>
        <CButton size="sm" variant="outline" onClick={() => { setStatus(""); void field.current?.refresh(); }}>
          Refresh directory
        </CButton>
      </CSpace>
      <output aria-live="polite">{status || directory.find((person) => person.value === value)?.label}</output>
    </CSpace>
  );
}
