import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const members = [
  {
    value: "team",
    label: "Delivery team",
    children: [
      { value: "A-142", label: "Alice" },
      { value: "B-159", label: "Alan" },
      { value: "C-174", label: "Unavailable", disabled: true },
    ],
  },
];

export default function CheckboxSelection() {
  const [value, setValue] = useState<TreeSelection>([]);

  return (
    <CSpace direction="column" size={12}>
      <CTreeSelect
        data={members}
        treeCheckable
        multiple
        treeCheckedStrategy="child"
        clearable
        value={value}
        onValueChange={(next) => setValue(next ?? [])}
        aria-label="Checkbox multiple selection"
      />
      <p style={{ margin: 0 }}>Selected codes <output>{JSON.stringify(value)}</output></p>
    </CSpace>
  );
}
