import { useState } from "react";

const data = [
  {
    value: "product",
    label: "产品中心",
    children: [
      { value: "design", label: "设计部" },
      { value: "engineering", label: "研发部" },
    ],
  },
  {
    value: "operations",
    label: "运营中心",
    children: [
      { value: "support", label: "客户服务部" },
      { value: "locked", label: "归档部门（禁用）", disabled: true },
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
        placeholder="选择部门"
      />
      <p role="status">当前部门：{value || "未选择"}</p>
    </CSpace>
  );
}
