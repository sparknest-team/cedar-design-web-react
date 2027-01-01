import { useState } from "react";
import type { PeopleSelectOption, PeopleSelectProps } from "@cedar-design/ui-react/people-select";

const people: readonly PeopleSelectOption[] = [
  { value: "alice", label: "Alice" },
  { value: "bob", label: "Bob" },
  { value: "carol", label: "Carol" },
  { value: "david", label: "David", disabled: true },
];

const loadPeople: Extract<PeopleSelectProps["options"], (...args: never[]) => unknown> = async (query, { signal }) => {
  await new Promise<void>((resolve) => setTimeout(resolve, 200));
  if (signal.aborted) {
    return [];
  }
  return people.filter((person) => person.label.toLowerCase().includes(query.toLowerCase()));
};

export default function ChooseReviewers() {
  const [personId, setPersonId] = useState<string | null>("alice");
  const [personIds, setPersonIds] = useState<string[]>(["alice", "bob"]);

  return (
    <CSpace direction="column">
      <p>单选人员</p>
      <CPeopleSelect
        aria-label="单选人员"
        value={personId}
        onChange={(next) => setPersonId(typeof next === "string" ? next : null)}
        options={people}
        clearable
        emptyValue={null}
      />
      <p>多选人员（异步搜索）</p>
      <CPeopleSelect
        aria-label="多选人员"
        value={personIds}
        onChange={(next) => setPersonIds(Array.isArray(next) ? next : [])}
        options={loadPeople}
        multiple
        clearable
      />
      <p role="status">IDs: {personIds.join(", ") || "—"}</p>
      <CPeopleSelect value={personIds} options={people} multiple readPretty />
    </CSpace>
  );
}
