import type { TreeNodeValue } from "../model";

export function getFlattenTreeData<Node extends { children?: readonly Node[] }>(tree: readonly Node[]) {
  const flattened: Node[] = [];
  function visit(nodes: readonly Node[]) {
    for (const node of nodes) {
      flattened.push(node);
      if (node.children) visit(node.children);
    }
  }
  visit(tree);
  return flattened;
}

export function getKey2TreeNode<Node extends { key: TreeNodeValue }>(nodes: readonly Node[]) {
  return new Map(nodes.map(node => [node.key, node]));
}

export function isNodeSelectable(node: { selectable: boolean; disabled: boolean }) {
  return node.selectable && !node.disabled;
}

export function isNodeExpandable<Node>(node: { isLeaf?: boolean; children?: readonly Node[] }) {
  return !node.isLeaf && node.children;
}

export function isLeafNode(node: { isLeaf?: boolean; children?: readonly unknown[] }) {
  return node.isLeaf ?? !node.children;
}
