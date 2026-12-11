import { useState } from "react";

const members = [
  {
    value: "team",
    label: "Delivery team",
    children: [
      { value: "A-142", label: "Alice" },
      { value: "B-159", label: "Alan" },
      { value: "C-174", label: "Unavailable", disabled: true },
    ],
  },
];

export default function SearchOptions() {
  const [clear, setClear] = useState("");
  const [keep, setKeep] = useState("");
  const [popup, setPopup] = useState(false);
  const editMode = popup ? "click" : "direct";

  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={popup} onValueChange={(next) => setPopup(next === true)}>
        Use popup editing
      </CCheckbox>
      <p style={{ margin: 0 }}>
        Search for Al in either of the first two fields and compare the query after selection. In popup mode, close with Escape and reopen to check query retention. Enter A-142 in the third field to search by code.
      </p>
      <CTreeSelect editMode={editMode} data={members} multiple filterable aria-label="Clear query after selection" onInputValueChange={setClear} />
      <output aria-label="Clear query after selection">{clear || "—"}</output>
      <CTreeSelect
        editMode={editMode}
        data={members}
        multiple
        filterable
        retainInputValue
        aria-label="Keep query after selection"
        onInputValueChange={setKeep}
      />
      <output aria-label="Keep query after selection">{keep || "—"}</output>
      <CTreeSelect data={members} filterable caseSensitive searchFields={["label", "value"]} aria-label="Case-sensitive label or code search" />
    </CSpace>
  );
}
