import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const data: TreeNodeData[] = [
  {
    value: "product",
    label: "Product",
    children: [
      { value: "design", label: "Design" },
      { value: "engineering", label: "Engineering" },
    ],
  },
  {
    value: "operations",
    label: "Operations",
    children: [
      { value: "support", label: "Support" },
      { value: "locked", label: "Archived department (disabled)", disabled: true },
    ],
  },
];

export default function CheckboxSelection() {
  const [value, setValue] = useState<string[]>(["design"]);

  return (
    <CSpace direction="column">
      <CTreeSelect
        value={value}
        onValueChange={(next) => setValue(Array.isArray(next) ? next.map(String) : [])}
        data={data}
        treeProps={{ defaultExpandAll: true }}
        multiple
        treeCheckable
        treeCheckedStrategy="child"
        clearable
        placeholder="Select departments"
      />
      <p role="status">Selected departments: {value.join(", ") || "None"}</p>
      <CTreeSelect value={value} data={data} multiple treeCheckable readPretty />
    </CSpace>
  );
}
