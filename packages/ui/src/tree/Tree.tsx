"use client";
import { anchorDirection } from "../trigger/anchor-direction";
import { useConfig } from "../config-provider/context";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { treeProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { eventOriginatesWithin } from "../_utils/event-origin";
import {forwardRef, Fragment, useCallback, useId, useImperativeHandle, useRef, useState, type HTMLAttributes, type MouseEvent, type Ref, type ReactNode } from "react";
import type { ComponentSize } from "../_utils/constant";
import { FormFieldContext } from "../form/context";
import { VirtualList, type ListExpose, type ListScrollOptions, type ListVirtualListProps } from "../list/VirtualList";
import { Checkbox } from "../checkbox";
import { getCheckedStateByCheck, getCheckedStateByInitKeys, isNodeCheckable, publicCheckedKeys } from "./check-state";
import { BranchTransition } from "./BranchTransition";
import { Switcher } from "./Switcher";
import { useTreeDrag, type TreeDragProps } from "./useTreeDrag";
import { useNodeLoading } from "./useNodeLoading";
import { getKey2TreeNode, isNodeSelectable } from "./utils";
import { flatten, type TreeNodeStatus, type TreeNodeData, type TreeNodeValue as Key, type TreeFieldNames, type TreeFilterNode, type TreeSelectableType, type TreeCheckableType, type TreeCheckedStrategy, type Row, type TreeLoadMore } from "./model";

type Target = {node?:TreeNodeData; e?:Event};
export interface TreeInstance {
  scrollIntoView(options:Omit<ListScrollOptions,"key"> & {value?:Key}):void;
  getCheckedNodes(options?:{checkedStrategy?:TreeCheckedStrategy;includeHalfChecked?:boolean}):TreeNodeData[];
  getHalfCheckedNodes():TreeNodeData[];
  checkNode(keys:Key | Key[],checked?:boolean,onlyCheckLeaf?:boolean):void;
  checkAll(checked?:boolean):void;
  getSelectedNodes():TreeNodeData[];
  getExpandedNodes():TreeNodeData[];
  selectNode(keys:Key | Key[],selected?:boolean):void;
  selectAll(selected?:boolean):void;
  expandNode(keys:Key | Key[],expanded?:boolean):void;
  expandAll(expanded?:boolean):void;
}
export interface TreeProps extends Omit<HTMLAttributes<HTMLDivElement>,"onSelect" | keyof TreeDragProps>,TreeDragProps {
  ref?:Ref<TreeInstance>;
  data?:readonly TreeNodeData[];
  fieldNames?:TreeFieldNames;
  virtualListProps?:Omit<ListVirtualListProps,"itemKey">;
  loadMore?:TreeLoadMore;
  onLoadError?:(error:unknown,node:TreeNodeData)=>void;
  size?:ComponentSize;
  selectable?:TreeSelectableType;
  checkable?:TreeCheckableType;
  checkStrictly?:boolean;
  onlyCheckLeaf?:boolean;
  defaultExpandChecked?:boolean;
  checkedStrategy?:TreeCheckedStrategy;
  checkedValues?:Key[];
  defaultCheckedValues?:Key[];
  halfCheckedValues?:Key[];
  onCheck?:(keys:Key[], info:Target & {checked?:boolean;checkedNodes:TreeNodeData[];halfCheckedValues:Key[];halfCheckedNodes:TreeNodeData[]})=>void;
  multiple?:boolean;
  animation?:boolean;
  blockNode?:boolean;
  showLine?:boolean;
  disableSelectActionOnly?:boolean;
  searchValue?:string;
  filterTreeNode?:TreeFilterNode;
  defaultExpandAll?:boolean;
  defaultExpandSelected?:boolean;
  autoExpandParent?:boolean;
  selectedValues?:Key[];
  defaultSelectedValues?:Key[];
  expandedValues?:Key[];
  defaultExpandedValues?:Key[];
  actionOnNodeClick?:"expand";
  renderIcon?:(scope:TreeNodeStatus & {node:TreeNodeData})=>ReactNode;
  renderDragIcon?:(scope:TreeNodeStatus & {node:TreeNodeData})=>ReactNode;
  renderSwitcherIcon?:(node:TreeNodeData,status:TreeNodeStatus)=>ReactNode;
  renderLoadingIcon?:(node:TreeNodeData,status:TreeNodeStatus)=>ReactNode;
  renderLabel?:(node:TreeNodeData,status:TreeNodeStatus)=>ReactNode;
  renderExtra?:(node:TreeNodeData,status:TreeNodeStatus)=>ReactNode;
  onSelect?:(keys:Key[], info:Target & {selected?:boolean;selectedNodes:TreeNodeData[]})=>void;
  onExpand?:(keys:Key[], info:Target & {expanded?:boolean;expandedNodes:TreeNodeData[]})=>void;
}
function toggle(values:Key[],keys:Key[],add:boolean) {
  const result=new Set(values);
  keys.forEach(key=>add ? result.add(key) : result.delete(key));
  return [...result];
}
function useTreeState<T>(value: T, controlled: boolean, setLocal: (value: T) => void) {
  const current = useRef({ value, controlled });
  useLayoutEffect(() => { current.current = { value, controlled }; });
  function write(next: T) {
    if (current.current.controlled) return;
    current.current.value = next;
    setLocal(next);
  }
  return [() => current.current.value, write] as const;
}
export interface TreeKeyboardDelegate {
  readActiveKey(): Key | undefined;
  navigate(event: KeyboardEvent, rtl: boolean): boolean;
}
interface FieldNavigation {
  open: boolean;
  canInteract?: () => boolean;
  delegate: Ref<TreeKeyboardDelegate>;
  checkOnEnter: boolean;
  onActiveId(id: string | undefined): void;
  reset: unknown;
  candidates?: ReadonlySet<TreeNodeData>;
}
type TreeViewProps = TreeProps & {
  fieldNavigation?: FieldNavigation;
  onNodeLoaded?: () => void;
  readCheckedValues?: () => Key[];
  readSelectedValues?: () => Key[];
};
const TreeControl = forwardRef<TreeInstance, TreeViewProps>(function TreeView({fieldNavigation,data=[],fieldNames={},virtualListProps,loadMore,onLoadError,onNodeLoaded,size="md",multiple=false,animation=true,blockNode=false,showLine=false,disableSelectActionOnly=false,selectable=true,
  checkable=false, checkStrictly=false, onlyCheckLeaf=false, defaultExpandChecked, checkedStrategy="all",
  checkedValues, readCheckedValues, defaultCheckedValues=[], halfCheckedValues,onCheck,
  selectedValues,readSelectedValues,defaultSelectedValues=[],expandedValues,defaultExpandedValues,defaultExpandAll=true,defaultExpandSelected,
  autoExpandParent=true,actionOnNodeClick,searchValue,filterTreeNode,renderIcon,renderDragIcon,renderLoadingIcon,renderSwitcherIcon,renderLabel,renderExtra,onSelect,onExpand,
  draggable,allowDrop,onDrop,onDragStart,onDragOver,onDragLeave,onDragEnd,
  className,onKeyDown,onFocus,...native}, ref) {
  const { dir, prefixCls = "c" } = useConfig();
  const base = prefixCls + "-tree";
  const rows=flatten(data,fieldNames,selectable,checkable,!!loadMore);
  const byKey=getKey2TreeNode(rows);
  const drag=useTreeDrag(byKey,base,{draggable,allowDrop,onDrop,onDragStart,onDragOver,onDragLeave,onDragEnd});
  const initialize=(keys:Key[])=>getCheckedStateByInitKeys({initCheckedValues:keys,key2TreeNode:byKey,checkStrictly,onlyCheckLeaf});
  const [localChecks,setChecks]=useState(()=>initialize(defaultCheckedValues));
  const [checked,derivedHalf]=checkedValues===undefined ? localChecks : initialize(checkedValues);
  const half=checkStrictly && halfCheckedValues ? halfCheckedValues : derivedHalf;
  const [localSelection,setSelection]=useState(defaultSelectedValues);
  const selected=selectedValues ?? localSelection;
  const [localExpanded,setExpanded]=useState<Key[]>(()=>{
    if (defaultExpandedValues) return [...new Set(defaultExpandedValues.flatMap(key=>{
      const row=byKey.get(key);
      return row ? [...(autoExpandParent ? row.parents : []),key] : [];
    }))];
    if (defaultExpandAll) return rows.filter(row=>row.children.length).map(row=>row.key);
    const revealed=[...(defaultExpandSelected ? selected : []), ...(defaultExpandChecked ? checked : [])];
    return [...new Set(revealed.flatMap(key=>byKey.get(key)?.parents ?? []))];
  });
  const expanded=expandedValues ?? localExpanded;
  const [readLocalChecks, writeChecks] = useTreeState([checked, derivedHalf], checkedValues !== undefined, setChecks);
  const [readLocalSelected, writeSelected] = useTreeState(selected, selectedValues !== undefined, setSelection);
  const [readExpanded, writeExpanded] = useTreeState(expanded, expandedValues !== undefined, setExpanded);
  const readSelected = readSelectedValues ?? readLocalSelected;
  function readChecks() {
    const state = readCheckedValues ? initialize(readCheckedValues()) : readLocalChecks();
    return checkStrictly && halfCheckedValues ? [state[0], halfCheckedValues] : state;
  }
  const getNodes=(keys:Key[])=>keys.flatMap(key=>{const row=byKey.get(key);return row ? [row.data] : [];});
  const treeId=useId();
  const nodeId=(key:Key)=>treeId+"-"+typeof key+"-"+encodeURIComponent(String(key));
  const root=useRef<HTMLDivElement>(null);
  const virtual=useRef<ListExpose>(null);
  const [mountedActive,setMountedActive]=useState<string>();
  const trackActive=useCallback((node:HTMLDivElement|null)=>setMountedActive(node?.id),[]);
  const [active,setActive]=useState<Key>();
  const matches=new Set<Key>();
  if (searchValue || filterTreeNode) {
    for (const row of rows) {
      if (filterTreeNode && !filterTreeNode(row.data)) continue;
      if (searchValue && !row.label.toLowerCase().includes(searchValue.toLowerCase())) continue;
      [row.key,...row.parents].forEach(key=>matches.add(key));
    }
  }
  const visible=rows.filter(row=>(!searchValue && !filterTreeNode || matches.has(row.key)) && row.parents.every(key=>expanded.includes(key)));
  const focusable=visible.filter(row=>!row.disabled);
  let current=focusable.find(row=>row.key===active);
  const [lastReset,setLastReset] = useState(fieldNavigation?.reset);
  if (fieldNavigation && (!current || lastReset !== fieldNavigation.reset)) {
    if (lastReset !== fieldNavigation.reset) setLastReset(fieldNavigation.reset);
    const matching = fieldNavigation.candidates ? focusable.filter(row => fieldNavigation.candidates!.has(row.data)) : focusable;
    const pool = matching.length ? matching : focusable;
    current = pool.find(row => selected.includes(row.key) || checked.includes(row.key)) ?? pool[0];
    if (active !== current?.key) setActive(current?.key);
  }
  if (!current && active!==undefined) {
    const ancestors=byKey.get(active)?.parents ?? [];
    current=[...focusable].reverse().find(row=>ancestors.includes(row.key)) ?? focusable[0];
    if (active!==current?.key) setActive(current?.key);
  }
  const currentKey = current?.key;
  const requestedActive = useRef(currentKey);
  const scrollRevision = useRef(0);
  useLayoutEffect(() => { requestedActive.current = currentKey; }, [currentKey]);
  useLayoutEffect(() => () => { scrollRevision.current++; }, []);
  function activate(key: Key) {
    requestedActive.current = key;
    setActive(key);
  }
  function focus(row:Row | undefined) {
    if (!row || row.disabled) return;
    const host = root.current;
    if (!host) return;
    activate(row.key);
    if (!fieldNavigation) host.focus({preventScroll:true});
    if (root.current !== host) return;
    if (virtual.current) {
      virtual.current.scrollIntoView({key:row.key,align:"auto"});
      return;
    }
    const revision = ++scrollRevision.current;
    const treeRoot = host.getRootNode() as Document | ShadowRoot;
    const scroll = () => {
      if (root.current !== host || revision !== scrollRevision.current || requestedActive.current !== row.key) return;
      if (!fieldNavigation && treeRoot.activeElement !== host) return;
      const target = treeRoot.getElementById?.(nodeId(row.key));
      if (target && host.contains(target)) target.scrollIntoView?.({block:"nearest",inline:"nearest"});
    };
    if (fieldNavigation) scroll();
    else queueMicrotask(scroll);
  }
  function select(keys:Key[],add:boolean,target?:Key,e?:Event) {
    const allowed=keys.filter(key=>{const row=byKey.get(key);return row && isNodeSelectable(row);});
    if (!allowed.length) return;
    const next=multiple ? toggle(readSelected(),allowed,add) : add ? [allowed[0]] : [];
    writeSelected(next);
    onSelect?.(next,{selected:target===undefined ? undefined : add,node:target===undefined ? undefined : byKey.get(target)?.data,selectedNodes:getNodes(next),e});
  }
  function expand(keys:Key[],add:boolean,target?:Key,e?:Event) {
    const next=toggle(readExpanded(),keys.filter(key=>byKey.has(key) && !byKey.get(key)?.leaf),add);
    writeExpanded(next);
    onExpand?.(next,{expanded:target===undefined ? undefined : add,node:target===undefined ? undefined : byKey.get(target)?.data,expandedNodes:getNodes(next),e});
  }
  function publishChecks(state:Key[][],add?:boolean,target?:Key,e?:Event) {
    writeChecks(state);
    const keys=publicCheckedKeys(state[0],byKey,checkedStrategy);
    onCheck?.(keys,{checked:target===undefined ? undefined : add,node:target===undefined ? undefined : byKey.get(target)?.data,
      checkedNodes:getNodes(keys),halfCheckedValues:state[1],halfCheckedNodes:getNodes(state[1]),e});
  }
  function check(keys:Key[],add:boolean,target?:Key,e?:Event,leafOnly=false) {
    const initial = readChecks();
    let state = initial;
    for (const key of keys) {
      const row=byKey.get(key);
      if (!row || !isNodeCheckable(row) || (leafOnly && !checkStrictly && !row.leaf)) continue;
      state=getCheckedStateByCheck({node:row,checked:add,checkedValues:state[0],indeterminateKeys:state[1],checkStrictly});
    }
    if (state[0]!==initial[0]) publishChecks(state,add,target,e);
  }
  const loading=useNodeLoading(root,byKey,loadMore,key=>{
    expand([key],true,key);
    if (readChecks()[0].includes(key)) check([key],true,key);
    onNodeLoaded?.();
  },onLoadError);
  function toggleBranch(row:Row,event:Event) {
    if (row.leaf || row.disabled) return;
    const isExpanded = readExpanded().includes(row.key);
    if (loadMore && !row.children.length && !isExpanded) {
      void loading.load(row);
    } else expand([row.key],!isExpanded,row.key,event);
  }
  const childrenField = fieldNames.children ?? "children";
  const canExpand = (row: Row | undefined): row is Row =>
    Boolean(row && !row.leaf && Array.isArray(row.data[childrenField]));
  const commands: TreeInstance = {
    scrollIntoView:({value,...options})=>virtual.current?.scrollIntoView({...options,key:value}),
    getCheckedNodes:(options={})=>{
      const [values, partial] = readChecks();
      return getNodes([...publicCheckedKeys(values,byKey,options.checkedStrategy ?? checkedStrategy),...(options.includeHalfChecked ? partial : [])]);
    },
    getHalfCheckedNodes:()=>getNodes(readChecks()[1]),
    checkNode:(keys,add=true,leafOnly=false)=>check(Array.isArray(keys)?keys:[keys],add,Array.isArray(keys)?undefined:keys,undefined,leafOnly),
    checkAll:(add=true)=>publishChecks(initialize(add ? rows.filter(isNodeCheckable).map(row=>row.key) : [])),
    getSelectedNodes:()=>getNodes(readSelected()),getExpandedNodes:()=>getNodes(readExpanded()),
    selectNode:(keys,add=true)=>select(Array.isArray(keys)?keys:[keys],add,Array.isArray(keys)?undefined:keys),
    expandNode:(keys,add=true)=>expand((Array.isArray(keys)?keys:[keys]).filter(key=>canExpand(byKey.get(key))),
      add,Array.isArray(keys)?undefined:keys),
    selectAll:(add=true)=>{const allowed=rows.filter(isNodeSelectable);const next=add ? (multiple ? allowed : allowed.slice(0,1)).map(row=>row.key) : [];writeSelected(next);onSelect?.(next,{selectedNodes:getNodes(next)});},
    expandAll:(add=true)=>{const next=add ? rows.filter(canExpand).map(row=>row.key) : [];writeExpanded(next);onExpand?.(next,{expandedNodes:getNodes(next)});},
  };
  const currentCommands = useRef<TreeInstance | null>(null);
  useLayoutEffect(() => {
    currentCommands.current = commands;
    return () => { currentCommands.current = null; };
  });
  useImperativeHandle(ref, () => ({
    scrollIntoView: options => currentCommands.current?.scrollIntoView(options),
    getCheckedNodes: options => currentCommands.current?.getCheckedNodes(options) ?? [],
    getHalfCheckedNodes: () => currentCommands.current?.getHalfCheckedNodes() ?? [],
    checkNode: (keys, checked, onlyCheckLeaf) => currentCommands.current?.checkNode(keys, checked, onlyCheckLeaf),
    checkAll: checked => currentCommands.current?.checkAll(checked),
    getSelectedNodes: () => currentCommands.current?.getSelectedNodes() ?? [],
    getExpandedNodes: () => currentCommands.current?.getExpandedNodes() ?? [],
    selectNode: (keys, selected) => currentCommands.current?.selectNode(keys, selected),
    selectAll: selected => currentCommands.current?.selectAll(selected),
    expandNode: (keys, expanded) => currentCommands.current?.expandNode(keys, expanded),
    expandAll: expanded => currentCommands.current?.expandAll(expanded),
  }), []);
  function renderRow(row:Row) {
    const status={loading:loading.busy(row),checked:checked.includes(row.key),selected:selected.includes(row.key),
      indeterminate:half.includes(row.key),expanded:expanded.includes(row.key),isLeaf:row.leaf};
    const scope={node:row.data,...status};
    function selectRow(event: MouseEvent<HTMLElement>) {
      if (!eventOriginatesWithin(event) || event.defaultPrevented || row.disabled || fieldNavigation?.canInteract?.() === false) return;
      focus(row);
      if (actionOnNodeClick === "expand") toggleBranch(row, event.nativeEvent);
      select([row.key], !multiple || !readSelected().includes(row.key), row.key, event.nativeEvent);
    }
    return <div role="treeitem" ref={virtualListProps && current?.key===row.key ? trackActive : undefined} id={nodeId(row.key)} key={nodeId(row.key)} data-level={row.parents.length} data-key={row.key} data-focused={current?.key===row.key} aria-level={row.parents.length+1}
      aria-expanded={row.leaf ? undefined : expanded.includes(row.key)} aria-selected={status.selected}
      aria-busy={loading.busy(row) || undefined}
      aria-checked={row.checkable ? half.includes(row.key) ? "mixed" : checked.includes(row.key) : undefined}
      aria-disabled={row.disabled || undefined} className={[`${base}-node`,row.leaf && `${base}-node-is-leaf`,row.tail && `${base}-node-is-tail`,!row.selectable && !disableSelectActionOnly && `${base}-node-disabled-selectable`,drag.enabled(row) && `${base}-node-draggable`,expanded.includes(row.key) && `${base}-node-expanded`,selected.includes(row.key) && `${base}-node-selected`,row.disabled && `${base}-node-disabled`].filter(Boolean).join(" ")}
      onMouseEnter={fieldNavigation ? event => {
        if (eventOriginatesWithin(event) && !row.disabled && fieldNavigation.canInteract?.() !== false) activate(row.key);
      } : undefined}
      onClick={event => { if (event.target === event.currentTarget) selectRow(event); }}>
      <span className={`${base}-node-indent`} aria-hidden>{row.parents.map(parent=><span className={byKey.get(parent)?.tail ? `${base}-node-indent-block ${base}-node-indent-block-lineless` : `${base}-node-indent-block`} key={nodeId(parent)}/>)}</span>
      <span className={status.expanded ? `${base}-node-switcher ${base}-node-switcher-expanded` : `${base}-node-switcher`} aria-hidden onClick={e=>{if(!eventOriginatesWithin(e))return;e.stopPropagation();if(!row.disabled && !row.leaf && fieldNavigation?.canInteract?.() !== false){focus(row);toggleBranch(row,e.nativeEvent);}}}>
        <Switcher base={base} node={row.data} status={status} showLine={showLine} renderSwitcher={renderSwitcherIcon} renderLoading={renderLoadingIcon}/></span>
      {row.checkable && <span aria-hidden="true" onMouseDown={e=>e.preventDefault()} onClickCapture={e=>{
        if (!eventOriginatesWithin(e)) return;
        e.stopPropagation();e.preventDefault();
        if(isNodeCheckable(row) && fieldNavigation?.canInteract?.() !== false){focus(row);check([row.key],!readChecks()[0].includes(row.key),row.key,e.nativeEvent);}
      }}><FormFieldContext.Provider value={{}}><Checkbox checked={checked.includes(row.key)} indeterminate={half.includes(row.key)} disabled={!isNodeCheckable(row)}
        tabIndex={-1} uninjectGroupContext /></FormFieldContext.Provider></span>}
      <span {...drag.title(row)} onClick={selectRow} className={[`${base}-node-title`,blockNode && `${base}-node-title-block`,drag.titleClass(row)].filter(Boolean).join(" ")}>
        {(row.icon || renderIcon) && <span className={`${base}-node-icon ${base}-node-custom-icon`}>{row.icon ? row.icon(status) : renderIcon?.(scope)}</span>}
        <span className={`${base}-node-title-text`}>{renderLabel ? renderLabel(row.data,status) : row.label}
        {drag.enabled(row) && <span aria-hidden="true" className={`${base}-node-drag-icon`}>{row.data.dragIcon ? row.data.dragIcon(status) : renderDragIcon ? renderDragIcon(scope) : "⠿"}</span>}</span>
      </span>{renderExtra?.(row.data,status)}
    </div>;
  }
  function renderBranch(row:Row):ReactNode {
    if ((searchValue || filterTreeNode) && !matches.has(row.key)) return null;
    return <Fragment key={nodeId(row.key)}>
      {renderRow(row)}
      {!!row.children.length && <BranchTransition base={base} animation={animation} open={expanded.includes(row.key)}>
        {()=>row.children.map(renderBranch)}
      </BranchTransition>}
    </Fragment>;
  }
  const activeId=current && nodeId(current.key);
  const publishedId = !virtualListProps || mountedActive===activeId ? activeId : undefined;
  const publishId = fieldNavigation?.onActiveId;
  useLayoutEffect(() => {
    publishId?.(publishedId);
    return () => publishId?.(undefined);
  }, [publishId,publishedId]);
  const fieldActiveIndex = fieldNavigation?.open && virtualListProps && current ? visible.indexOf(current) : -1;
  useLayoutEffect(() => {
    if (fieldActiveIndex >= 0) virtual.current?.scrollIntoView({ index: fieldActiveIndex, align: "auto" });
  }, [currentKey, fieldActiveIndex]);
  function readNavigationRow() {
    return focusable.find(candidate => candidate.key === requestedActive.current) ?? current ?? focusable[0];
  }
  function navigate(event: KeyboardEvent, rtl: boolean) {
      if (fieldNavigation?.canInteract?.() === false) return false;
      const row = readNavigationRow();
      if (!row) return false;
      const index=focusable.indexOf(row);
      // A TreeSelect loader can insert child records before it finishes expanding the branch.
      const canToggleBranch = !fieldNavigation || !loading.busy(row);
      switch(event.key) {
        case "Home":focus(focusable[0]);break;
        case "End":focus(focusable.at(-1));break;
        case "ArrowDown":focus(focusable[fieldNavigation ? (index+1)%focusable.length : index+1]);break;
        case "ArrowUp":focus(focusable[fieldNavigation ? (index+focusable.length-1)%focusable.length : index-1]);break;
        case rtl?"ArrowLeft":"ArrowRight":
          if (!row.leaf && !readExpanded().includes(row.key)) {
            if (canToggleBranch) toggleBranch(row,event);
          } else focus(focusable.find(child=>child.parents.at(-1)===row.key));
          break;
        case rtl?"ArrowRight":"ArrowLeft":
          if (!row.leaf && readExpanded().includes(row.key)) {
            if (canToggleBranch) expand([row.key],false,row.key,event);
          } else focus([...focusable].reverse().find(parent=>row.parents.includes(parent.key)));
          break;
        case " ":
          if (fieldNavigation) return false;
          if(isNodeCheckable(row)){check([row.key],!readChecks()[0].includes(row.key),row.key,event);break;}
          select([row.key],!multiple || !readSelected().includes(row.key),row.key,event);break;
        case "Enter":
          if (fieldNavigation?.checkOnEnter) {
            if (isNodeCheckable(row)) check([row.key], !readChecks()[0].includes(row.key), row.key, event);
            else if (!row.leaf && canToggleBranch) toggleBranch(row, event);
            break;
          }
          if (fieldNavigation && !row.selectable && !row.leaf) {
            if (canToggleBranch) toggleBranch(row,event);
            break;
          }
          select([row.key],!multiple || !readSelected().includes(row.key),row.key,event);break;
        default:return false;
      }
      return true;
  }
  useImperativeHandle(fieldNavigation?.delegate, () => ({ navigate, readActiveKey: () => readNavigationRow()?.key }));
  return <div {...native} ref={root} role="tree" tabIndex={native.tabIndex ?? 0} aria-multiselectable={multiple || undefined}
    aria-activedescendant={!virtualListProps || mountedActive===activeId ? activeId : undefined} className={[base,showLine && `${base}-show-line`,checkable && `${base}-checkable`,`${base}-size-`+size,blockNode && `${base}-block-node`,className].filter(Boolean).join(" ")}
    onFocus={e=>{if(!eventOriginatesWithin(e))return;onFocus?.(e);if(e.target===root.current && requestedActive.current===undefined)focus(focusable.find(row=>selected.includes(row.key)) ?? focusable[0]);}}
    onKeyDown={e=>{
      if (!eventOriginatesWithin(e)) return;
      onKeyDown?.(e);
      if(fieldNavigation || e.defaultPrevented || e.target!==root.current || e.altKey || e.ctrlKey || e.metaKey || e.nativeEvent.isComposing || e.keyCode===229)return;
      if (navigate(e.nativeEvent,anchorDirection(e.currentTarget, dir) === "rtl")) e.preventDefault();
    }}>
    {virtualListProps ? <VirtualList ref={virtual} contentRole="presentation" data={visible}
      options={{...virtualListProps,itemKey:"key"}} renderItem={({item})=>renderRow(item)}/> : rows.filter(row=>!row.parent).map(renderBranch)}
  </div>;
});
export const TreeView = withPropsDefaults<TreeViewProps, TreeInstance>(TreeControl, treeProps);
export const Tree: ReturnType<typeof withPropsDefaults<TreeProps, TreeInstance>> = TreeView;
