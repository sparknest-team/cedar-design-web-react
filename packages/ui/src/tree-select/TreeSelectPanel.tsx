import { useEffect, useMemo, useReducer, useRef, useState, type Ref, type ReactNode, type CSSProperties } from "react";
import {Empty} from "../empty";
import Loading from "../loading";
import {useConfig} from "../config-provider/context";
import {Scrollbar, type ListScrollbarProps} from "../scrollbar/Scrollbar";
import {TreeView, type TreeKeyboardDelegate, type TreeInstance, type TreeProps} from "../tree/Tree";
import { flatten, type TreeNodeData, type TreeNodeValue, type TreeFieldNames, type TreeSelectableType } from "../tree/model";

type Owned = "data" | "fieldNames" | "multiple" | "checkable" | "selectable" | "checkStrictly" | "checkedStrategy" |
  "loadMore" | "size" | "filterTreeNode" | "searchValue" | "checkedValues" | "selectedValues" |
  "defaultCheckedValues" | "defaultSelectedValues" | "disableSelectActionOnly" | "onSelect" | "onCheck" | "ref";
export type TreeSelectTreeOptions = Omit<TreeProps, Owned> & Partial<Record<Owned, never>>;
interface PanelProps {
  data: readonly TreeNodeData[];
  keys: TreeNodeValue[];
  readKeys?: () => TreeNodeValue[];
  fieldNames?: TreeFieldNames;
  multiple?: boolean;
  treeCheckable?: boolean;
  treeCheckStrictly?: boolean;
  treeCheckedStrategy?: TreeProps["checkedStrategy"];
  selectable?: TreeSelectableType | "leaf";
  size?: TreeProps["size"];
  treeProps?: Partial<TreeProps>;
  loadMore?: TreeProps["loadMore"];
  onLoadError?: TreeProps["onLoadError"];
  query?: string;
  searchFields?: readonly ("label" | "value")[];
  caseSensitive?: boolean;
  disableFilter?: boolean;
  filterMethod?: (query: string, node: TreeNodeData) => boolean;
  empty?: ReactNode;
  loading?: boolean;
  renderLoader?: () => ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  showHeaderOnEmpty?: boolean;
  showFooterOnEmpty?: boolean;
  dropdownClassName?: string | string[];
  dropdownStyle?: CSSProperties;
  scrollbar?: boolean | ListScrollbarProps;
  renderTreeLabel?: TreeProps["renderLabel"];
  renderTreeExtra?: TreeProps["renderExtra"];
  navigation?: {delegate: Ref<TreeKeyboardDelegate>; onActiveId(id:string | undefined):void; open:boolean; canInteract?: () => boolean};
  panelRef?: (element: HTMLDivElement | null) => void;
  onChange: (keys: TreeNodeValue[]) => void;
}
const defaultNames: TreeFieldNames = {};
const labelField = ["label"] as const;
const onlyLeaf: TreeSelectableType = (_, info) => info.isLeaf;

export function TreeSelectPanel({data, keys, readKeys, fieldNames = defaultNames, multiple, treeCheckable, treeCheckStrictly,
  treeCheckedStrategy, selectable = true, size, treeProps, loadMore, onLoadError, query = "", searchFields = labelField,
  caseSensitive, disableFilter, filterMethod, empty, panelRef, navigation, onChange, loading, renderLoader,
  header, footer, showHeaderOnEmpty, showFooterOnEmpty, dropdownClassName, dropdownStyle, scrollbar = true,
  renderTreeLabel, renderTreeExtra}: PanelProps) {
  const config = useConfig();
  const tree = useRef<TreeInstance>(null);
  const select = selectable === "leaf" ? onlyLeaf : selectable;
  const check = treeCheckable ? select : false;
  const [loadRevision, refreshRows] = useReducer((revision: number) => revision + 1, 0);
  // A loader can append children to its node without replacing the data array.
  // oxlint-disable-next-line react-hooks/exhaustive-deps
  const rows = useMemo(() => flatten(data, fieldNames, select, check, !!loadMore), [data, fieldNames, select, check, loadMore, loadRevision]);
  const request = useMemo(() => {
    if (!query || disableFilter) return undefined;
    const needle = caseSensitive ? query : query.toLowerCase();
    return () => new Set(rows.filter(row => filterMethod ? filterMethod(query, row.data) : searchFields.some(field => {
      const raw = row.data[fieldNames[field] ?? field];
      if (raw == null) return false;
      const text = String(raw);
      return (caseSensitive ? text : text.toLowerCase()).includes(needle);
    })).map(row => row.data));
  }, [query, disableFilter, rows, caseSensitive, filterMethod, searchFields, fieldNames]);
  const [result, setResult] = useState<{request:typeof request; nodes:Set<TreeNodeData>}>();
  useEffect(() => {
    if (!request) return;
    let active = true;
    const timer = setTimeout(() => {
      const nodes = request();
      if (active) setResult({request, nodes});
    }, 100);
    return () => {active = false; clearTimeout(timer);};
  }, [request]);
  const matches = result?.request === request ? result?.nodes : undefined;
  const reset = navigation?.open ? matches ?? true : false;
  const isEmpty = !rows.length || matches?.size === 0;
  const renderLabel = renderTreeLabel ?? treeProps?.renderLabel;
  const treeView = <TreeView fieldNavigation={navigation && {...navigation, reset, candidates:matches, checkOnEnter:!!treeCheckable}} blockNode actionOnNodeClick={selectable === "leaf" ? "expand" : undefined} {...treeProps}
    renderLabel={renderLabel && ((node,status) => renderLabel(node,status) ?? String(node[fieldNames.label ?? "label"] ?? ""))}
    renderExtra={renderTreeExtra ?? treeProps?.renderExtra}
    ref={tree} data={data} fieldNames={fieldNames} size={size} selectable={select} checkable={check} disableSelectActionOnly
    multiple={multiple || treeCheckable} checkStrictly={treeCheckStrictly} checkedStrategy={treeCheckedStrategy}
    loadMore={loadMore} onLoadError={onLoadError} onNodeLoaded={refreshRows}
    filterTreeNode={request ? node => matches?.has(node) ?? false : undefined}
    checkedValues={treeCheckable ? keys : []} selectedValues={treeCheckable ? [] : keys}
    readCheckedValues={treeCheckable ? readKeys : undefined} readSelectedValues={treeCheckable ? undefined : readKeys}
    onCheck={next => onChange(next)} onSelect={(next, {node}) => {
      if (!treeCheckable) {onChange(next); return;}
      if (!node || !tree.current) return;
      const key = rows.find(row => row.data === node)?.key;
      if (key !== undefined) tree.current.checkNode(key, !tree.current.getCheckedNodes({checkedStrategy:"all"}).includes(node));
    }}/>;
  const classes = ["c-tree-select-popup"];
  if (header != null) classes.push("c-tree-select-has-header");
  if (footer != null) classes.push("c-tree-select-has-footer");
  if (dropdownClassName) classes.push(...(Array.isArray(dropdownClassName) ? dropdownClassName : [dropdownClassName]));
  const style = treeProps?.virtualListProps ? {...dropdownStyle, maxHeight:"unset", maxBlockSize:"unset"} : dropdownStyle;
  return <div className={classes.join(" ")} style={style}>
    {header != null && (!isEmpty || showHeaderOnEmpty) && <div className="c-tree-select-header">{header}</div>}
    {loading ? renderLoader?.() ?? <Loading/> : isEmpty ? empty ?? config.renderEmpty?.({component:"tree-select"}) ?? <Empty/> :
      <div ref={panelRef} className="c-tree-select-tree-wrapper">
        {scrollbar ? <Scrollbar {...(typeof scrollbar === "object" ? scrollbar : {})}>{treeView}</Scrollbar> : treeView}
      </div>}
    {footer != null && (!isEmpty || showFooterOnEmpty) && <div className="c-tree-select-footer">{footer}</div>}
  </div>;
}
