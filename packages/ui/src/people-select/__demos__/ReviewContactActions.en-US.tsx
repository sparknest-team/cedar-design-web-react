import { useState } from "react";

const directory = [
  { value: "lin", label: "Lin Chen" },
  { value: "ada", label: "Ada Lovelace" },
  { value: "bob", label: "Bob Reed" },
];

export default function ReviewContactActions() {
  const [offline, setOffline] = useState(false);
  const [status, setStatus] = useState("");
  async function notify(person: { value: string; label?: string }) {
    await new Promise<void>((resolve) => window.setTimeout(resolve, 450));
    if (offline) throw new Error("Messaging service unavailable");
    setStatus("Connected: " + (person.label ?? person.value));
  }
  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={offline} onValueChange={(next) => setOffline(next === true)}>
        Simulate messaging outage
      </CCheckbox>
      <CPeopleSelect
        isLabel
        multiple
        value={["lin", "ada"]}
        options={directory}
        showPhone
        showChat
        call={notify}
        chat={notify}
        onActionError={(_, action) => setStatus(action === "call" ? "Call failed" : "Message failed")}
      />
      <CPeopleSelect
        isLabel
        value="bob"
        fallbackOption={(id) => directory.find((person) => person.value === id) ?? { value: id, label: id }}
        renderActions={({ person, disabled }) => (
          <CButton size="xs" disabled={disabled} onClick={() => setStatus("Logged: " + (person.label ?? person.value))}>
            Log contact
          </CButton>
        )}
      />
      <output aria-live="polite">{status}</output>
    </CSpace>
  );
}
