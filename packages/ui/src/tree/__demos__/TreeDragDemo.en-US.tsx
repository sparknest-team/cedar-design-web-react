import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

interface Task extends TreeNodeData {
  children?: Task[];
}

const tasks: Task[] = [
  { value: "plan", label: "Planning", children: [
    { value: "requirements", label: "Confirm requirements" },
    { value: "preparation", label: "Prepare plan", disableCheckbox: true, children: [
      { value: "baseline", label: "Fixed baseline (drag disabled)", draggable: false },
    ] },
  ] },
  { value: "release", label: "Release", children: [
    { value: "review", label: "Review changes", checkable: false, children: [
      { value: "signoff", label: "Sign off checklist" },
      { value: "publish", label: "Publish release" },
    ] },
    { value: "notify", label: "Notify team" },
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
      onValueChange={value => setCheckable(value === true)}>Show checkboxes</CCheckbox>
    <CTree aria-label="Release checklist" data={items} draggable blockNode checkable={checkable}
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
