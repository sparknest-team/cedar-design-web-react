import type { ReactNode } from "react";

export type TreeNodeValue = string | number;
export interface TreeNodeStatus {
  loading: boolean;
  checked: boolean;
  selected: boolean;
  indeterminate: boolean;
  expanded: boolean;
  isLeaf: boolean;
}
export interface TreeNodeData {
  [field: string]: unknown;
  value?: TreeNodeValue;
  label?: string;
  disabled?: boolean;
  isLeaf?: boolean;
  draggable?: boolean;
  dragIcon?: (status: TreeNodeStatus) => ReactNode;
  loadingIcon?: (status: TreeNodeStatus) => ReactNode;
  selectable?: boolean;
  checkable?: boolean;
  disableCheckbox?: boolean;
  children?: readonly TreeNodeData[];
  icon?: (status: TreeNodeStatus) => ReactNode;
  switcherIcon?: (status: TreeNodeStatus) => ReactNode;
}
export type TreeFieldNames = Partial<Record<"value" | "label" | "children" | "disabled" | "isLeaf" | "disableCheckbox" | "checkable" | "icon", string>>;
export type TreeLoadMore = (node: TreeNodeData) => Promise<void>;
export type TreeFilterNode = (node: TreeNodeData) => boolean;
export type TreeSelectableType = boolean | ((node: TreeNodeData, info: { level: number; isLeaf: boolean }) => boolean);
export type TreeCheckableType = TreeSelectableType;
export type TreeCheckedStrategy = "all" | "parent" | "child";
export interface Row {
  tail: boolean;
  parent?: Row;
  children: Row[];
  checkable: boolean;
  disableCheckbox: boolean;
  key: TreeNodeValue;
  data: TreeNodeData;
  parents: TreeNodeValue[];
  label: string;
  leaf: boolean;
  disabled: boolean;
  selectable: boolean;
  icon?: (status: TreeNodeStatus) => ReactNode;
}
export function flatten(data: readonly TreeNodeData[], names: TreeFieldNames, selectable: TreeSelectableType, checkable: TreeCheckableType, lazy: boolean) {
  const rows: Row[] = [];
  function visit(nodes: readonly TreeNodeData[], parents: TreeNodeValue[], path: string, parent?: Row) {
    nodes.forEach((item,index) => {
      const location = path + "/" + index;
      const key = item[names.value ?? "value"] as TreeNodeValue | undefined ?? "__cedar_tree" + location;
      const children = item[names.children ?? "children"] as TreeNodeData[] | undefined;
      const leaf = lazy ? !!item[names.isLeaf ?? "isLeaf"] : !children?.length;
      const info={level:parents.length,isLeaf:leaf};
      const ownCheckable=item[names.checkable ?? "checkable"] as boolean | undefined;
      const row:Row={parent, children:[], tail:index===nodes.length-1,
        checkable:ownCheckable ?? (typeof checkable==="function" ? checkable(item,info) : checkable),
        disableCheckbox:!!item[names.disableCheckbox ?? "disableCheckbox"], key, data:item, parents, leaf, label:String(item[names.label ?? "label"] ?? ""),
        disabled:!!item[names.disabled ?? "disabled"], icon:item[names.icon ?? "icon"] as Row["icon"],
        selectable:item.selectable ?? (typeof selectable === "function" ? selectable(item,info) : selectable)};
      rows.push(row);
      parent?.children.push(row);
      if (children?.length) visit(children,[...parents,key],location,row);
    });
  }
  visit(data,[],"");
  return rows;
}
