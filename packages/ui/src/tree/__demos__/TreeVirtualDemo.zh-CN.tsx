import { useRef } from "react";
import type { TreeInstance, TreeNodeData } from "@cedar-design/ui-react/tree";

function buildTree(path = "0", level = 2): TreeNodeData[] {
  const list: TreeNodeData[] = [];
  for (let i = 0; i < 10; i += 1) {
    const key = `${path}-${i}`;
    const treeNode: TreeNodeData = {
      label: key,
      value: key,
    };
    if (level > 0) {
      treeNode.children = buildTree(key, level - 1);
    }
    list.push(treeNode);
  }
  return list;
}

const treeData = buildTree();

export default function TreeVirtualDemo() {
  const treeRef = useRef<TreeInstance>(null);

  return (
    <div>
      <CButton
        status="primary"
        style={{ marginBottom: 20 }}
        onClick={() => treeRef.current?.scrollIntoView({ value: "0-0-2-2" })}
      >
        滚动到 0-0-2-2（第 26 个节点）
      </CButton>
      <CTree
        ref={treeRef}
        aria-label="虚拟列表树"
        blockNode
        checkable
        data={treeData}
        virtualListProps={{ height: 200 }}
      />
    </div>
  );
}
