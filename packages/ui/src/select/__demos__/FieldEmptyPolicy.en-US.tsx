import { useState } from "react";

const options = [{ label: "North depot", value: "north" }];
const emptyTextValues = ["", "unassigned"];

export default function FieldEmptyPolicy() {
  const [location, setLocation] = useState("unassigned");
  const [note, setNote] = useState<string | null | undefined>("unassigned");
  const [amount, setAmount] = useState<number | null | undefined>(0);
  const [query, setQuery] = useState<string | null | undefined>("unassigned");
  const [saved, setSaved] = useState("");

  return (
    <section aria-label="Form field empty-value overrides">
      <CForm model={{ location, note, amount, query }} emptyValues={[null]}
        onSubmitSuccess={() => setSaved([location, note, amount, query].join(" / "))}>
        <CForm.Item field="location" label="Pickup point" required validateTrigger={[]}>
          <CSelect options={options} value={location} onValueChange={next => setLocation(typeof next === "string" ? next : "")} editMode="direct"
            emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </CForm.Item>
        <CForm.Item field="note" label="Pickup note" required validateTrigger={[]}>
          <CTextarea value={note} onValueChange={setNote} emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </CForm.Item>
        <CForm.Item field="amount" label="Parcel count" required validateTrigger={[]}>
          <CInputNumber value={amount} onValueChange={setAmount} min={0} emptyValues={[0]} emptyValue={0} clearable />
        </CForm.Item>
        <CForm.Item field="query" label="Search term" required validateTrigger={[]}>
          <CSearch value={query} onValueChange={setQuery} emptyValues={emptyTextValues} emptyValue="unassigned" clearable />
        </CForm.Item>
        <button type="button" onClick={() => {
          setLocation("north"); setNote("Call on arrival"); setAmount(2); setQuery("North");
        }}>Fill in defaults</button>
        <button type="button" onClick={() => {
          setLocation("unassigned"); setNote("unassigned"); setAmount(0); setQuery("unassigned"); setSaved("");
        }}>Set empty values</button>
        <button type="submit">Save pickup details</button>
      </CForm>
      <p>Saved pickup details <output>{saved}</output></p>
    </section>
  );
}
