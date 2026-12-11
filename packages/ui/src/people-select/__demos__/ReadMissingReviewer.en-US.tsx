import { useState } from "react";

const directory = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function ReadMissingReviewer() {
  const [showArchived, setShowArchived] = useState(false);
  const options = showArchived
    ? [...directory, { value: "archived", label: "Yvonne Zhou" }]
    : directory;
  return (
    <CSpace direction="column" size={8}>
      <CPeopleSelect
        editMode="click"
        aria-label="Ticket reviewers"
        multiple
        options={options}
        value={["lin", "archived", "ada"]}
        fallbackOption={false}
        defaultText="Person unavailable"
      />
      <div>
        <CButton onClick={() => setShowArchived(true)}>Load archived person</CButton>
      </div>
    </CSpace>
  );
}
