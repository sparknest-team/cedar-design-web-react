import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

interface Task extends TreeNodeData {
  children?: Task[];
}

const tasks: Task[] = [
  { value: "plan", label: "计划", children: [
    { value: "requirements", label: "确认需求" },
    { value: "preparation", label: "制定计划", disableCheckbox: true, children: [
      { value: "baseline", label: "固定基线（禁止拖动）", draggable: false },
    ] },
  ] },
  { value: "release", label: "发布", children: [
    { value: "review", label: "审核变更", checkable: false, children: [
      { value: "signoff", label: "签署核对表" },
      { value: "publish", label: "发布版本" },
    ] },
    { value: "notify", label: "通知团队" },
  ] },
];

function findNode(siblings: Task[], value: TreeNodeData["value"]): { node: Task; siblings: Task[] } | undefined {
  for (const node of siblings) {
    if (node.value === value) return { node, siblings };
    if (node.children) {
      const found = findNode(node.children, value);
      if (found) return found;
    }
  }
}

export default function ReleaseChecklist() {
  const [items, setItems] = useState(tasks);
  const [checkable, setCheckable] = useState(false);
  return <>
    <CCheckbox editMode="direct" checked={checkable}
      onValueChange={value => setCheckable(value === true)}>显示复选框</CCheckbox>
    <CTree aria-label="发布清单" data={items} draggable blockNode checkable={checkable}
      onDrop={({ dragNode, dropNode, dropPosition }) => {
        setItems(previous => {
          const next = structuredClone(previous);
          const source = findNode(next, dragNode.value);
          const target = findNode(next, dropNode.value);
          if (!source || !target || source.node === target.node ||
            findNode(source.node.children ?? [], dropNode.value)) return previous;

          source.siblings.splice(source.siblings.indexOf(source.node), 1);
          if (dropPosition === 0) {
            (target.node.children ??= []).push(source.node);
          } else {
            const index = target.siblings.indexOf(target.node);
            target.siblings.splice(index + (dropPosition === 1 ? 1 : 0), 0, source.node);
          }
          return next;
        });
      }} />
  </>;
}
