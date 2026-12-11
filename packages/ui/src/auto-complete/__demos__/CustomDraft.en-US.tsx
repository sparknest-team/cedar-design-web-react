import { useState } from "react";
const options = ["Design", "Engineering", "Operations"];

export default function CustomDraft() {
  const [value, setValue] = useState<string | null>("");
  return (
    <div>
      <p>Choose a suggestion to commit immediately, or confirm custom text.</p>
      <CAutoComplete
        value={value}
        onValueChange={setValue}
        editMode="click"
        options={options}
        aria-label="Suggestions"
      />
      <p>Committed value: {value || "—"}</p>
    </div>
  );
}
