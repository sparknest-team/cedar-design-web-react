import { useState } from "react";

const nodes = [
  {
    value: "north",
    label: "北区",
    children: [
      { value: "N-A", label: "北区 A 站" },
      { value: "N-B", label: "北区 B 站" },
    ],
  },
];
const treeProps = { showLine: true, defaultExpandAll: true };
const triggerProps = { placement: "top-start" as const, autoFitPosition: false, popupOffset: 8 };

export default function TreeSelectBoundary() {
  const [open, setOpen] = useState(false);
  return (
    <CSpace direction="column" size={8} style={{ maxWidth: 360 }}>
      <CTreeSelect
        editMode="direct"
        aria-label="树形候选配置"
        data={nodes}
        size="sm"
        open={open}
        onOpenChange={setOpen}
        popupContainer={false}
        treeProps={treeProps}
        triggerProps={triggerProps}
      />
      <output>{open ? "候选树已打开" : "候选树已关闭"}</output>
    </CSpace>
  );
}
