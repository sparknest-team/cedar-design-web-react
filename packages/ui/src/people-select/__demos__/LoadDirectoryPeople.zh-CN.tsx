import { useCallback, useState } from "react";
import type { PeopleSelectOption, PeopleSelectProps } from "@cedar-design/ui-react/people-select";

const people: readonly PeopleSelectOption[] = [
  { value: "alice", label: "Alice", mobile: "13800000000" },
  { value: "bob", label: "Bob", mobile: "13900000000" },
  { value: "carol", label: "Carol", disabled: true },
];

export default function LoadDirectoryPeople() {
  const [personId, setPersonId] = useState<string | null>(null);
  const [errorText, setErrorText] = useState("");

  // 模拟请求；实际业务应将 signal 传给 fetch 等请求库。
  const loadPeople = useCallback<Extract<PeopleSelectProps["options"], (...args: never[]) => unknown>>(async (query, { signal }) => {
    setErrorText("");
    await new Promise<void>((resolve) => setTimeout(resolve, 400));
    if (signal.aborted) return [];
    return people.filter((person) => person.label.toLowerCase().includes(query.toLowerCase()));
  }, []);

  function onLoadError(error: unknown) {
    setErrorText(error instanceof Error ? error.message : String(error));
  }

  return (
    <CSpace direction="column">
      <CPeopleSelect
        aria-label="搜索人员"
        value={personId}
        onChange={(next) => setPersonId(typeof next === "string" ? next : null)}
        options={loadPeople}
        searchDelay={300}
        placeholder="Alice / Bob"
        clearable
        emptyValue={null}
        onLoadError={onLoadError}
      />
      <p role="status">ID: {personId ?? "—"}</p>
      {errorText ? <p role="alert">{errorText}</p> : null}
    </CSpace>
  );
}
