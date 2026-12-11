import { useState } from "react";
const options = ["Cedar", "Maple", "Vue"];

export default function MatchingPolicy() {
  const [allowEmpty, setAllowEmpty] = useState(false);
  const [filter, setFilter] = useState(true);
  const [value, setValue] = useState<string | null>("");
  const shouldOpen = (text: string) => allowEmpty || text.length >= 2;
  return (
    <CSpace direction="column" size="md">
      <CCheckbox
        checked={allowEmpty}
        onValueChange={(next) => setAllowEmpty(Boolean(next))}
      >
        Allow opening with empty input
      </CCheckbox>
      <CCheckbox
        checked={filter}
        onValueChange={(next) => setFilter(Boolean(next))}
      >
        Filter suggestions by input
      </CCheckbox>
      <CAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        filterOption={filter}
        shouldOpen={shouldOpen}
        placeholder="Type two characters to open by default"
        aria-label="Type two characters to open by default"
      />
      <p>
        Opening conditions are separate from filtering. If there are no matches,
        the menu stays closed.
      </p>
    </CSpace>
  );
}
