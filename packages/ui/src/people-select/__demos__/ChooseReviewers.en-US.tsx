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
      <p>Single person</p>
      <CPeopleSelect
        aria-label="Single person"
        value={personId}
        onChange={(next) => setPersonId(typeof next === "string" ? next : null)}
        options={people}
        clearable
        emptyValue={null}
      />
      <p>Multiple people (async search)</p>
      <CPeopleSelect
        aria-label="Multiple people"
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
