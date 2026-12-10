import { useState } from "react";

const directories = [
  [{ value: "lin", label: "林晨" }],
  [{ value: "ada", label: "Ada" }],
];

const loaders = directories.map(
  (people) =>
    async (query: string, { signal }: { signal: AbortSignal }) => {
      signal.throwIfAborted();
      return people.filter((person) => person.label.toLowerCase().includes(query.toLowerCase()));
    },
);

export default function TeamDirectory() {
  const [team, setTeam] = useState(0);
  return (
    <CSpace direction="column" size={8}>
      <CSpace align="center">
        <CButton size="sm" variant="outline" onClick={() => setTeam((current) => 1 - current)}>
          切换团队
        </CButton>
        <output>团队 {team + 1}</output>
      </CSpace>
      <CPeopleSelect aria-label="审核人员" editMode="direct" options={loaders[team]} clearable />
    </CSpace>
  );
}
