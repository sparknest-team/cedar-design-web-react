import { useState } from "react";

const directory = [
  { value: "lin", label: "陈琳" },
  { value: "ada", label: "艾达" },
  { value: "bob", label: "鲍勃" },
];

export default function ChooseReviewers() {
  const [assignee, setAssignee] = useState<string | string[] | null>("lin");
  const [reviewers, setReviewers] = useState<string | string[] | null>(["ada"]);
  return (
    <CSpace direction="column" size={12}>
      <CPeopleSelect aria-label="负责人" options={directory} clearable value={assignee} onValueChange={setAssignee} />
      <CPeopleSelect aria-label="评审员" options={directory} multiple clearable value={reviewers} onValueChange={setReviewers} />
      <div aria-live="polite">
        已选评审员: <CPeopleSelect isLabel multiple value={reviewers} options={directory} emptyText="暂无评审员" />
      </div>
    </CSpace>
  );
}
