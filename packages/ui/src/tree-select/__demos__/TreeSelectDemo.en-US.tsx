import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const depots = [
  {
    value: "west",
    label: "West region",
    children: [
      { value: "riverside", label: "Riverside" },
      { value: "hillcrest", label: "Hillcrest" },
    ],
  },
];

export default function DepotPicker() {
  const [value, setValue] = useState<TreeSelection>();
  return (
    <CSpace direction="column" size={8}>
      <CTreeSelect
        aria-label="Delivery depot"
        data={depots}
        selectable="leaf"
        filterable
        renderLabel={(item) => <strong>Depot · {item.label}</strong>}
        labelInValue
        value={value ?? null}
        onValueChange={setValue}
      />
      <p style={{ margin: 0 }}>
        Selected depot · {value && typeof value === "object" && "label" in value ? value.label : "None"}
      </p>
    </CSpace>
  );
}
