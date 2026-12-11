import type { ReactNode } from "react";
import type { TreeNodeData, TreeNodeStatus } from "./model";

interface Props {
  base: string;
  node: TreeNodeData;
  status: TreeNodeStatus;
  showLine: boolean;
  renderSwitcher?: (node: TreeNodeData, status: TreeNodeStatus) => ReactNode;
  renderLoading?: (node: TreeNodeData, status: TreeNodeStatus) => ReactNode;
}

function DefaultIcon({ leaf }: { leaf: boolean }) {
  return <svg viewBox="0 0 48 48" width="1em" height="1em" focusable="false">
    {leaf ? <path fill="none" stroke="currentColor" strokeWidth="4"
      d="M16 21H32M16 29H26M37 42H11C9.89543 42 9 41.1046 9 40V8C9 6.89543 9.89543 6 11 6H32L39 13V40C39 41.1046 38.1046 42 37 42Z"/> :
      <path fill="currentColor" d="M24.9375 34.8287C24.4571 35.4292 23.5438 35.4292 23.0634 34.8287L9.56013 17.9496C8.93156 17.1639 9.49097 16 10.4972 16L37.5037 16C38.5099 16 39.0693 17.1639 38.4407 17.9496L24.9375 34.8287Z"/>}
  </svg>;
}

export function Switcher({base,node,status,showLine,renderSwitcher,renderLoading}:Props) {
  if (status.loading) return (node.loadingIcon ? node.loadingIcon(status) : renderLoading?.(node,status)) ?? "…";
  if (status.isLeaf && !showLine) return null;
  const custom = node.switcherIcon ? node.switcherIcon(status) : renderSwitcher?.(node,status);
  const icon = custom ?? (showLine && !status.isLeaf ?
    <span className={status.expanded ? `${base}-node-minus-icon` : `${base}-node-plus-icon`}/> :
    <DefaultIcon leaf={status.isLeaf}/>);
  const content = <span className={`${base}-node-switcher-icon`}>{icon}</span>;
  return showLine ? content : <span className={`${base}-node-icon-hover`}>{content}</span>;
}
