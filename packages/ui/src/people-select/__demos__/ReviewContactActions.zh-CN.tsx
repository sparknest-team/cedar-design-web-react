import { useEffect, useState } from "react";
import type { PeopleSelectOption, PeopleSelectProps } from "@cedar-design/ui-react/people-select";

const people: PeopleSelectOption[] = [
  {
    value: "alice",
    label: "Alice",
    mobile: "13800000000",
    avatar:
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="24" height="24"%3E%3Ccircle cx="12" cy="12" r="12" fill="%236579af"/%3E%3C/svg%3E',
  },
  { value: "bob", label: "Bob", mobile: "13900000000" },
];

const loadOptions: Extract<PeopleSelectProps["options"], (...args: never[]) => unknown> = async (query, { signal }) => {
  await new Promise<void>((resolve) => setTimeout(resolve, 200));
  if (signal.aborted) return [];
  return people.filter((person) => person.label.toLowerCase().includes(query.toLowerCase()));
};

export default function ReviewContactActions() {
  const [personId, setPersonId] = useState<string | null>("alice");
  const [log, setLog] = useState("");
  const [displayed, setDisplayed] = useState<Record<string, PeopleSelectOption>>({});

  // 模拟详情请求：回显数据独立更新，不加入候选列表。
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDisplayed((prev) => ({ ...prev, alice: people[0]! }));
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  const fallbackOption = (id: string) => displayed[id] ?? { value: id, label: id };

  async function call(person: PeopleSelectOption) {
    setLog(`Call: ${person.mobile || person.value}`);
  }

  async function chat(person: PeopleSelectOption) {
    setLog(`Chat: ${person.value}`);
  }

  return (
    <CSpace direction="column">
      <CPeopleSelect
        aria-label="选择联系人"
        value={personId}
        onChange={(next) => setPersonId(typeof next === "string" ? next : null)}
        options={loadOptions}
        fallbackOption={fallbackOption}
        clearable
        emptyValue={null}
      />
      <CPeopleSelect
        value={personId}
        fallbackOption={fallbackOption}
        showPhone
        showChat
        call={call}
        chat={chat}
        readPretty
      />
      <p role="status">{log}</p>
    </CSpace>
  );
}
