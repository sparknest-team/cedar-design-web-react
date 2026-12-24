import { useState } from "react";
import type { TreeSelectTreeOptions, TreeSelectTriggerOptions } from "@cedar-design/ui-react/tree-select";

const triggerOptions: TreeSelectTriggerOptions = {
  placement: "top-start",
  popupOffset: 8,
};

const data = [
  {
    value: "fruit",
    label: "水果",
    children: [{ value: "apple", label: "Apple" }],
  },
];

const treeOptions: TreeSelectTreeOptions = {
  showLine: true,
  defaultExpandAll: false,
};

export default function TreeSelectBoundary() {
  const [open, setOpen] = useState(false);
  return (
    <CSpace direction="column">
      <CButton onClick={() => setOpen((current) => !current)}>{open ? "关闭面板" : "打开面板"}</CButton>
      <CTreeSelect
        editMode="direct"
        open={open}
        onOpenChange={setOpen}
        data={data}
        treeProps={treeOptions}
        triggerProps={triggerOptions}
        aria-label="透传配置示例"
      />
      <p role="status">顶层 open：{String(open)}；嵌套配置：向上展开并调整偏移。</p>
    </CSpace>
  );
}
