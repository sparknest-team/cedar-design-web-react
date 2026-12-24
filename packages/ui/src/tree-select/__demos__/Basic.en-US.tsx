import { useState } from "react";

const data = [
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
      { value: "locked", label: "Archives department (disabled)", disabled: true },
    ],
  },
];

export default function Basic() {
  const [value, setValue] = useState<string>();
  return (
    <CSpace direction="column">
      <CTreeSelect
        value={value}
        onValueChange={(next) => setValue(typeof next === "string" ? next : undefined)}
        data={data}
        treeProps={{ defaultExpandAll: true }}
        selectable="leaf"
        clearable
        placeholder="Select department"
      />
      <p role="status">Current department: {value || "Not selected"}</p>
    </CSpace>
  );
}
