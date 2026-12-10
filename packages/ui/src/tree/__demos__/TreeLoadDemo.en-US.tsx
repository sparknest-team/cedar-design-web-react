import { useRef, useState } from "react";
import type { TreeInstance, TreeNodeData } from "@cedar-design/ui-react/tree";

async function loadTeams(department: TreeNodeData) {
  await new Promise<void>(resolve => setTimeout(resolve, 300));
  department.children = [
    { value: "platform", label: "Platform", isLeaf: true },
    { value: "product", label: "Product", isLeaf: true },
  ];
}

export default function DepartmentTeams() {
  const tree = useRef<TreeInstance>(null);
  const saved = useRef<TreeInstance | null>(null);
  const [expanded, setExpanded] = useState("");
  const [departments] = useState<TreeNodeData[]>(() => [
    { value: "engineering", label: "Engineering" },
  ]);
  function expandLoaded() {
    const instance = saved.current ?? tree.current;
    if (!instance) return;
    saved.current = instance;
    instance.expandAll();
    setExpanded(instance.getExpandedNodes().map(node => node.label).join(" / "));
  }

  return <section>
    <button type="button" onClick={expandLoaded}>Expand loaded branches</button>
    <output aria-live="polite">{expanded || "No expanded branches"}</output>
    <CTree ref={tree} aria-label="Departments loaded on demand" data={departments} loadMore={loadTeams} />
  </section>;
}
