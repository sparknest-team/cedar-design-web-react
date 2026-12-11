import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const depots = [
  { value: "north", label: "North depot" },
  { value: "south", label: "South depot" },
  { value: "west", label: "West depot" },
  { value: "locked", label: "Locked depot", disabled: true },
];

export default function TreeSelectDraft() {
  const [value, setValue] = useState<TreeSelection | undefined>([depots[0], depots[1], depots[3]]);
  const saved = Array.isArray(value)
    ? value.map((item) => (typeof item === "object" ? item.label : item)).join(", ")
    : "";

  return (
    <CSpace direction="column" size={8}>
      <CTreeSelect
        data={depots}
        aria-label="Edit delivery depots"
        editMode="click"
        multiple
        treeCheckable
        labelInValue
        value={value}
        onValueChange={setValue}
      />
      <output aria-label="Saved depots">{saved || "No depots selected"}</output>
    </CSpace>
  );
}
