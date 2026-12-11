import { useState } from "react";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada" },
];

export default function ReviewOwners() {
  const [owners, setOwners] = useState<string | string[] | null>(["lin"]);
  return (
    <CSpace direction="column" size={8}>
      <CPeopleSelect aria-label="Review owners" multiple clearable options={people} value={owners} onValueChange={setOwners} />
      <CPeopleSelect isLabel multiple options={people} value={owners} />
    </CSpace>
  );
}
