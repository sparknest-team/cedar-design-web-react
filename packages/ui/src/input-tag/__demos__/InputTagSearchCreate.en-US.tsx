import { useState } from "react";

type TagEntry = string | number | { value?: string | number; label?: string };
type TagSelection = TagEntry | TagEntry[] | null;

export default function InputTagSearchCreate() {
  const [value, setValue] = useState<TagSelection>([]);
  return (
    <CSpace direction="column" size={12}>
      <CInputTag
        aria-label="Delivery routes"
        placeholder="Find a route or add a tag"
        value={value}
        onValueChange={setValue}
        minSearchLength={2}
        uniqueValue
        options={[
          {
            isGroup: true,
            label: "Delivery routes",
            options: [
              { value: "north", label: "North route", disabled: true },
              { value: "south", label: "South route" },
              { value: "west", label: "West route" },
            ],
          },
        ]}
      />
      <output aria-live="polite">{JSON.stringify(value)}</output>
    </CSpace>
  );
}
