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
      <p>单选即生效: {immediate}</p>
      <CSelect
        aria-label="单选即生效"
        value={immediate}
        options={options}
        editMode="click"
        onValueChange={next => setImmediate(typeof next === "string" ? next : "")}
      />
      <p>确认后生效: {confirmed}</p>
      <CSelect
        aria-label="确认后生效"
        value={confirmed}
        options={options}
        editMode="click"
        needConfirm
        onValueChange={next => setConfirmed(typeof next === "string" ? next : "")}
      />
    </CSpace>
  );
}
