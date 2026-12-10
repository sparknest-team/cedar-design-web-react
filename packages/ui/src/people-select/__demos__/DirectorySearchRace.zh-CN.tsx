import { useState } from "react";

type DirectoryPerson = { value: string; label: string };

const people = new Map<string, DirectoryPerson>([
  ["ada", { value: "ada", label: "艾达" }],
  ["bob", { value: "bob", label: "鲍勃" }],
]);

function loadPeople(query: string): Promise<DirectoryPerson[]> | DirectoryPerson[] {
  if (!query) return [{ value: "lin", label: "陈琳" }];
  const match = people.get(query.toLowerCase());
  return new Promise((resolve) => setTimeout(() => resolve(match ? [match] : []), 360));
}

export default function DirectorySearchRace() {
  const [person, setPerson] = useState<string | string[] | null>("lin");
  const [sent, setSent] = useState("");
  return (
    <CSpace direction="column" size={8}>
      <p style={{ margin: 0 }}>先搜索 ada，看到已发送后将搜索词改为 bob。</p>
      <CPeopleSelect
        editMode="direct"
        filterable
        value={person}
        onValueChange={setPerson}
        aria-label="选择值班人员"
        options={loadPeople}
        searchDelay={650}
        onSearch={setSent}
      />
      <p role="status" style={{ margin: 0 }}>{sent ? "已发送 " + sent : "尚未发送"}</p>
    </CSpace>
  );
}
