import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const members = [
  {
    value: "team",
    label: "配送团队",
    children: [
      { value: "A-142", label: "林安" },
      { value: "B-159", label: "林安宁" },
      { value: "C-174", label: "暂不可用", disabled: true },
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
        aria-label="复选多选"
      />
      <p style={{ margin: 0 }}>已选编号 <output>{JSON.stringify(value)}</output></p>
    </CSpace>
  );
}
