import { useState } from "react";
import type { TreeSelectTreeOptions, TreeSelectTriggerOptions } from "@cedar-design/ui-react/tree-select";

const triggerOptions: TreeSelectTriggerOptions = {
  placement: "top-start",
  popupOffset: 8,
};

const data = [
  {
    value: "fruit",
    label: "Fruit",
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
      <CButton onClick={() => setOpen((current) => !current)}>{open ? "Close panel" : "Open panel"}</CButton>
      <CTreeSelect
        editMode="direct"
        open={open}
        onOpenChange={setOpen}
        data={data}
        treeProps={treeOptions}
        triggerProps={triggerOptions}
        aria-label="Popup placement"
      />
      <p role="status">Top level open: {String(open)}; Nested settings: open upwards with an offset.</p>
    </CSpace>
  );
}
