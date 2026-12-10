import { useState } from "react";

const people = [
  { value: "lin", label: "林晨" },
  { value: "ada", label: "Ada" },
];

export default function ReviewOwners() {
  const [owners, setOwners] = useState<string | string[] | null>(["lin"]);
  return (
    <CSpace direction="column" size={8}>
      <CPeopleSelect aria-label="审核负责人" multiple clearable options={people} value={owners} onValueChange={setOwners} />
      <CPeopleSelect isLabel multiple options={people} value={owners} />
    </CSpace>
  );
}
