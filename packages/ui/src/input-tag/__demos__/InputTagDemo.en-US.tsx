import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

export default function DeliveryCities() {
  const [cities, setCities] = useState<TagSelection>(["Shanghai"]);
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={dialog} onValueChange={(next) => setDialog(next === true)}>
        Edit in a dialog
      </CCheckbox>
      <CInputTag
        aria-label="Delivery cities"
        placeholder="Search or add a city"
        hint={false}
        editMode={dialog ? "click" : "direct"}
        value={cities}
        onValueChange={setCities}
        inputValue={query}
        onInputValueChange={setQuery}
        clearable
        uniqueValue
        options={[{ isGroup: true, label: "East China", options: ["Shanghai", "Hangzhou", "Suzhou"] }]}
      />
      <CButton size="sm" variant="outline" onMouseDown={(event) => event.preventDefault()} onClick={() => setQuery("Hangzhou")}>
        Search for Hangzhou
      </CButton>
    </CSpace>
  );
}
