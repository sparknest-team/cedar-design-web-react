import { useState } from "react";

const directory = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function ChooseReviewers() {
  const [assignee, setAssignee] = useState<string | string[] | null>("lin");
  const [reviewers, setReviewers] = useState<string | string[] | null>(["ada"]);
  return (
    <CSpace direction="column" size={12}>
      <CPeopleSelect aria-label="Assignee" options={directory} clearable value={assignee} onValueChange={setAssignee} />
      <CPeopleSelect aria-label="Reviewers" options={directory} multiple clearable value={reviewers} onValueChange={setReviewers} />
      <div aria-live="polite">
        Selected reviewers: <CPeopleSelect isLabel multiple value={reviewers} options={directory} emptyText="No reviewers" />
      </div>
    </CSpace>
  );
}
