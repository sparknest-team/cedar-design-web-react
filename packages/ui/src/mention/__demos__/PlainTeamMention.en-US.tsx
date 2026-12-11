import { useState } from "react";

const people = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function PlainTeamMention() {
  const [message, setMessage] = useState<string | null>("");
  return (
    <CSpace direction="column" size={8}>
      <CMention
        aria-label="Shift handover"
        options={people}
        placeholder="Type @ to find a teammate"
        value={message}
        onValueChange={setMessage}
      />
      <output aria-live="polite">{message}</output>
    </CSpace>
  );
}
