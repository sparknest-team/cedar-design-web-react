import { useState } from "react";

type DirectoryPerson = { value: string; label: string };

const people = new Map<string, DirectoryPerson>([
  ["ada", { value: "ada", label: "Ada Lovelace" }],
  ["bob", { value: "bob", label: "Bob Reed" }],
]);

function loadPeople(query: string): Promise<DirectoryPerson[]> | DirectoryPerson[] {
  if (!query) return [{ value: "lin", label: "Lin Chen" }];
  const match = people.get(query.toLowerCase());
  return new Promise((resolve) => setTimeout(() => resolve(match ? [match] : []), 360));
}

export default function DirectorySearchRace() {
  const [person, setPerson] = useState<string | string[] | null>("lin");
  const [sent, setSent] = useState("");
  return (
    <CSpace direction="column" size={8}>
      <p style={{ margin: 0 }}>Search for ada, then change the query to bob after the first request is sent.</p>
      <CPeopleSelect
        editMode="direct"
        filterable
        value={person}
        onValueChange={setPerson}
        aria-label="Choose a person on duty"
        options={loadPeople}
        searchDelay={650}
        onSearch={setSent}
      />
      <p role="status" style={{ margin: 0 }}>{sent ? "Sent " + sent : "No query sent"}</p>
    </CSpace>
  );
}
