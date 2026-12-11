import { useState } from "react";

const nodes = [
  {
    value: "north",
    label: "Northern region",
    children: [
      { value: "N-A", label: "North A depot" },
      { value: "N-B", label: "North B depot" },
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
        aria-label="Tree presentation options"
        data={nodes}
        size="sm"
        open={open}
        onOpenChange={setOpen}
        popupContainer={false}
        treeProps={treeProps}
        triggerProps={triggerProps}
      />
      <output>{open ? "Tree open" : "Tree closed"}</output>
    </CSpace>
  );
}
