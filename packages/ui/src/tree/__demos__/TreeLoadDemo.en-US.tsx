import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

function loadMore(nodeData: TreeNodeData) {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      nodeData.children = [
        { label: "leaf", value: `${String(nodeData.value)}-1`, isLeaf: true },
      ];
      resolve();
    }, 1000);
  });
}

export default function TreeLoadDemo() {
  const [treeData] = useState<TreeNodeData[]>(() => [
    {
      label: "Trunk 0-0",
      value: "0-0",
    },
    {
      label: "Trunk 0-1",
      value: "0-1",
      children: [
        {
          label: "Branch 0-1-1",
          value: "0-1-1",
        },
      ],
    },
  ]);

  return <CTree aria-label="Dynamic loading tree" data={treeData} loadMore={loadMore} />;
}
