import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

const data: TreeNodeData[] = [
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
        placeholder="选择多个部门"
      />
      <p role="status">已选部门：{value.join(", ") || "未选择"}</p>
      <CTreeSelect value={value} data={data} multiple treeCheckable readPretty />
    </CSpace>
  );
}
