import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const depots = [
  {
    value: "west",
    label: "西区",
    children: [
      { value: "riverside", label: "滨江站" },
      { value: "hillcrest", label: "山顶站" },
    ],
  },
];

export default function DepotPicker() {
  const [value, setValue] = useState<TreeSelection>();
  return (
    <CSpace direction="column" size={8}>
      <CTreeSelect
        aria-label="配送站点"
        data={depots}
        selectable="leaf"
        filterable
        renderLabel={(item) => <strong>站点 · {item.label}</strong>}
        labelInValue
        value={value ?? null}
        onValueChange={setValue}
      />
      <p style={{ margin: 0 }}>
        已选站点 · {value && typeof value === "object" && "label" in value ? value.label : "未选择"}
      </p>
    </CSpace>
  );
}
