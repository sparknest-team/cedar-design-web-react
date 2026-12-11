import { useRef, useState } from "react";
import type { TreeInstance, TreeNodeData } from "@cedar-design/ui-react/tree";

async function loadTeams(department: TreeNodeData) {
  await new Promise<void>(resolve => setTimeout(resolve, 300));
  department.children = [
    { value: "platform", label: "平台组", isLeaf: true },
    { value: "product", label: "产品组", isLeaf: true },
  ];
}

export default function DepartmentTeams() {
  const tree = useRef<TreeInstance>(null);
  const saved = useRef<TreeInstance | null>(null);
  const [expanded, setExpanded] = useState("");
  const [departments] = useState<TreeNodeData[]>(() => [
    { value: "engineering", label: "工程部" },
  ]);
  function expandLoaded() {
    const instance = saved.current ?? tree.current;
    if (!instance) return;
    saved.current = instance;
    instance.expandAll();
    setExpanded(instance.getExpandedNodes().map(node => node.label).join(" / "));
  }

  return <section>
    <button type="button" onClick={expandLoaded}>展开已加载分支</button>
    <output aria-live="polite">{expanded || "暂无展开分支"}</output>
    <CTree ref={tree} aria-label="按需加载的部门" data={departments} loadMore={loadTeams} />
  </section>;
}
