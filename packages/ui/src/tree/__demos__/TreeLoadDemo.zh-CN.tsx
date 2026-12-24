import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

function loadMore(nodeData: TreeNodeData) {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      nodeData.children = [
        { label: "叶节点", value: `${String(nodeData.value)}-1`, isLeaf: true },
      ];
      resolve();
    }, 1000);
  });
}

export default function TreeLoadDemo() {
  const [treeData] = useState<TreeNodeData[]>(() => [
    {
      label: "主干 0-0",
      value: "0-0",
    },
    {
      label: "主干 0-1",
      value: "0-1",
      children: [
        {
          label: "分支 0-1-1",
          value: "0-1-1",
        },
      ],
    },
  ]);

  return <CTree aria-label="动态加载树" data={treeData} loadMore={loadMore} />;
}
