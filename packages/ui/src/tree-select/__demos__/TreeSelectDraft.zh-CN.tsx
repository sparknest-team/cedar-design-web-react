import { useState } from "react";

type TreeValue = string | number;
type LabelValue = { value: TreeValue; label: string | number };
type TreeSelection = null | TreeValue | TreeValue[] | LabelValue | LabelValue[];

const depots = [
  { value: "north", label: "北区站点" },
  { value: "south", label: "南区站点" },
  { value: "west", label: "西区站点" },
  { value: "locked", label: "锁定站点", disabled: true },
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
        aria-label="编辑配送站点"
        editMode="click"
        multiple
        treeCheckable
        labelInValue
        value={value}
        onValueChange={setValue}
      />
      <output aria-label="已保存站点">{saved || "未选择站点"}</output>
    </CSpace>
  );
}
