import { useState } from "react";

const options = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
];

export default function SelectSingleConfirmation() {
  const [immediate, setImmediate] = useState("a");
  const [confirmed, setConfirmed] = useState("a");
  return (
    <CSpace direction="column">
      <p>Choose and apply: {immediate}</p>
      <CSelect
        aria-label="Choose and apply"
        value={immediate}
        options={options}
        editMode="click"
        onValueChange={next => setImmediate(typeof next === "string" ? next : "")}
      />
      <p>Confirm before applying: {confirmed}</p>
      <CSelect
        aria-label="Confirm before applying"
        value={confirmed}
        options={options}
        editMode="click"
        needConfirm
        onValueChange={next => setConfirmed(typeof next === "string" ? next : "")}
      />
    </CSpace>
  );
}
