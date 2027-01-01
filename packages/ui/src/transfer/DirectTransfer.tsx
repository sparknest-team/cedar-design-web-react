"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {Fragment, useId, useRef, useState} from "react";
import type {useOptionSource} from "../_utils/use-option-source";
import {useFormErrorDescription, useFormField} from "../form/context";
import {useI18n} from "../locale/runtime";
import {transferDefault} from "../locale/defaults/transfer";
import {VirtualList} from "../list/VirtualList";
import {useConfig} from "../config-provider/context";
import { IconDragDotVertical } from "@cedar-design/icons-react/icon-drag-dot-vertical";
import { IconInfoCircle } from "@cedar-design/icons-react/icon-info-circle";
import { IconClose } from "@cedar-design/icons-react/icon-close";
import { IconDelete } from "@cedar-design/icons-react/icon-delete";
import { Tooltip } from "../tooltip";
import {Empty} from "../empty";
import {Dialog} from "../dialog";
import {TargetMenu} from "./TargetMenu";
import {freezeTarget,reorderTargets,transferLists,updateSelection} from "./transfer-state";
import type {TransferItem,TransferSide,TransferTargetItem,TransferValue} from "./types";

import type {TransferControlProps} from "./Transfer";
const empty:readonly TransferItem[]=[];

function TransferRenameDialog({
  initialText,
  english,
  ownedPopupClass,
  dir,
  onClose,
  onConfirm,
}: {
  initialText: string;
  english: boolean;
  ownedPopupClass?: string;
  dir?: "rtl" | "ltr";
  onClose: () => void;
  onConfirm: (label: string) => void;
}) {
  const [text, setText] = useState(initialText);
  const trimmed = text.trim();
  const submit = () => {
    if (trimmed) onConfirm(trimmed);
  };
  return (
    <Dialog
      open
      className={ownedPopupClass}
      title={english ? "Rename" : "重命名"}
      width={420}
      dir={dir}
      confirmButtonDisabled={!trimmed}
      onOpenChange={next => {
        if (!next) onClose();
      }}
      onConfirm={submit}
    >
      <input
        aria-label={english ? "Name" : "名称"}
        value={text}
        onChange={event => setText(event.target.value)}
        onKeyDown={event => {
          if (event.key === "Enter" && !event.nativeEvent.isComposing) {
            event.preventDefault();
            submit();
          }
        }}
      />
    </Dialog>
  );
}

export function DirectTransfer(props:Omit<TransferControlProps,"defaultValue"|"data"|"onLoadError"> & {
  ownedPopupClass?: string;
  source: ReturnType<typeof useOptionSource<TransferItem>>;
  readTarget?: () => TransferTargetItem[] | null;
}) {
  const {ownedPopupClass,source,value,readTarget,disabled,readOnly,showSearch,sourceFilterable,targetFilterable,showSelected=true,showSelectAll=true,
    sourceTitle,targetTitle,title,clearText,virtualScroll=false,targetDraggable=false,targetOperation="remove",targetActions=[],onTargetAction,onRename,filter,sourceFilterPlaceholder,targetFilterPlaceholder,sourceSearchProps,targetSearchProps,
    renderSource,renderTarget,renderSourceTitle,renderTargetTitle,renderItem,onChange,onSearch,id,className,...attrs}=props;
  const base = (useConfig().prefixCls ?? "c") + "-transfer";
  const {settings,controlId}=useFormField(id);
  const {describe}=useFormErrorDescription();
  const {t,locale}=useI18n(transferDefault);
  const english=locale?.toLowerCase().startsWith("en");
  const locked=disabled ?? settings.disabled ?? false;
  const blocked=locked || (readOnly ?? settings.readOnly ?? false);
  const options=source.options ?? empty;
  const selected=value ?? [];
  const lists=transferLists(options,selected,showSelected);
  const keys=selected.map(item=>item.value);
  const drag=useRef<{key:TransferValue;visible:TransferValue[];query:string}|null>(null);
  useLayoutEffect(() => {
    if (blocked || !targetDraggable) drag.current = null;
    return () => { drag.current = null; };
  }, [blocked, targetDraggable]);
  const [queries,setQueries]=useState({source:"",target:""});
  useLayoutEffect(() => source.syncQuery(queries.source), [source, queries.source]);
  const uid=useId();
  const [rename,setRename]=useState<{value:TransferValue;initialText:string}>();
  if(rename && (blocked || !lists.state.has(rename.value) || lists.byKey.get(rename.value)?.disabled))setRename(undefined);
  function currentTarget() {
    return readTarget ? readTarget() ?? [] : selected;
  }
  function saveName(label: string) {
    if (!rename || !label || blocked) return;
    const target = currentTarget();
    if (!target.some(item => item.value === rename.value)) return;
    publish(target.map(item => item.value === rename.value ? { ...item, label } : { ...item }));
    onRename?.(rename.value,label);
    setRename(undefined);
  }
  function publish(next:TransferTargetItem[]) {
    if(blocked)return;
    onChange?.(next);
  }
  function select(next: TransferValue[] | ((current: TransferValue[]) => TransferValue[])) {
    const target = currentTarget();
    const current = target === selected ? lists : transferLists(options, target, showSelected);
    const nextKeys = typeof next === "function" ? next(target.map(item => item.value)) : next;
    publish(updateSelection(nextKeys, current));
  }
  function remove(values: Set<TransferValue>) {
    publish(currentTarget().filter(item => !values.has(item.value)).map(item => ({ ...item })));
  }
  const canMove=(item:TransferItem)=>!item.disabled && !item.required;
  function renderPanel(side:TransferSide) {
    const left=side==="source",raw=left?lists.source:lists.selected,query=queries[side];
    const filterRows = (rows: TransferItem[]) => query
      ? rows.filter(item => filter ? filter(query, item, side) : (left && source.remote) || item.label.toLowerCase().includes(query.toLowerCase()))
      : rows;
    const items = filterRows(raw);
    const clear = () => {
      const target = currentTarget();
      const current = target === selected ? lists : transferLists(options, target, showSelected);
      remove(new Set((left ? current.source : current.selected).filter(canMove).map(item => item.value)));
    };
    const valid = items.filter(item => !item.disabled && (!left || !item.required)).map(item => item.value);
    const count=valid.filter(k=>lists.state.has(k)).length;
    const checked=valid.length>0 && count===valid.length,indeterminate=count>0 && count<valid.length;
    function selectAll(want:boolean) {
      const visible=new Set(valid);
      select(current => want ? [...current,...valid] : current.filter(k=>!visible.has(k)));
    }
    const heading=left ? sourceTitle ?? title?.[0] ?? (english?"Select all":"全选") : targetTitle ?? title?.[1] ?? (english?"Selected":"已选");
    const header=left?renderSourceTitle:renderTargetTitle;
    const custom=left?renderSource:renderTarget;
    const searchProps=left?sourceSearchProps:targetSearchProps;
    const selectedCount=left?options.filter(item=>lists.state.has(item.value)).length:raw.length;
    function renderRow(item:TransferItem,i:number) {
      const text=renderItem ? renderItem({value:item.value,label:item.label,item}) : item.label;
      const rowClass = base + "-list-item";
      const disabledRow = blocked || item.disabled || (left && item.required);
      return <Fragment key={typeof item.value+":"+item.value}>
        {left && item.group && item.group!==items[i-1]?.group && <div className={base+"-view-group-title"}>{item.group}</div>}
        <div className={[rowClass, disabledRow && rowClass+"-disabled", item.fixed && rowClass+"-fixed", !left && targetDraggable && rowClass+"-draggable"].filter(Boolean).join(" ")} onDragOver={event=>{
          if(!left && !blocked && targetDraggable && drag.current)event.preventDefault();
        }} onDrop={event=>{
          if(left || blocked || !targetDraggable || !drag.current)return;
          event.preventDefault();
          const gesture=drag.current;
          drag.current=null;
          const target = currentTarget();
          const visible = target === selected ? items : filterRows(transferLists(options, target, showSelected).selected);
          if (gesture.query !== query || gesture.visible.length !== visible.length
            || visible.some((row, index) => row.value !== gesture.visible[index])) return;
          const next = reorderTargets(target, visible, gesture.key, item.value);
          if(next)publish(next);
        }}>
          {!left && targetDraggable && <span className={base+"-list-item-drag-handle"} aria-hidden="true" draggable={!blocked}
            onDragStart={event=>{
              if(blocked){event.preventDefault();return;}
              drag.current={key:item.value,visible:items.map(v=>v.value),query};
              if(event.dataTransfer){event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",String(item.value));}
            }} onDragEnd={()=>{drag.current=null;}}><IconDragDotVertical /></span>}
          <div className={base+"-list-item-details"}>
          {left ? <label className={base+"-list-item-content"}><input type="checkbox" checked={lists.state.has(item.value)} disabled={blocked || !canMove(item)}
            onChange={event=>select(current => event.target.checked ? [...current,item.value] : current.filter(key=>key!==item.value))}/>{text}</label> :
            <span className={base+"-list-item-content"}>{text}</span>}
          {item.tip && <Tooltip popupClass={ownedPopupClass} content={typeof item.tip==="function" ? item.tip() : item.tip}>
            <span className={base+"-list-item-tip"} tabIndex={0} aria-label={item.label}><IconInfoCircle /></span>
          </Tooltip>}
        </div>{!left && !blocked && !item.disabled && (targetOperation==="menu" ? <TargetMenu popupClass={ownedPopupClass} item={item} english={!!english}
          label={t("transfer.actions")} actions={targetActions} rename={()=>setRename({value:item.value,initialText:item.label})}
          freeze={side=>{const next=freezeTarget(currentTarget(),item.value,side);if(next)publish(next);}}
          remove={()=>{if(!item.required)remove(new Set([item.value]));}} run={action=>onTargetAction?.(action.key,item)}/> : <button type="button" className={base+"-list-item-remove-btn"} disabled={item.required}
          aria-label={(english?"Remove ":"移回候选：")+item.label} onClick={event=>{event.stopPropagation();remove(new Set([item.value]));}}><IconClose /></button>)}</div>
      </Fragment>;
    }
    return <section key={side} className={base+"-view "+base+"-view-"+side} aria-labelledby={uid+side}>
      <div className={base+"-view-header"} id={header ? uid+side : undefined}>
        {header ? header({countTotal:raw.length,countSelected:selectedCount,searchValue:query,checked,indeterminate,onSelectAllChange:selectAll,onClear:clear}) : <>
          <span className={base+"-view-header-title"} id={uid+side}>{left && showSelectAll ?
            <label><input type="checkbox" checked={checked} disabled={blocked} ref={el=>{if(el)el.indeterminate=indeterminate;}}
              onChange={e=>selectAll(e.target.checked)}/>{heading}</label> : heading}</span>
          <span className={left?base+"-view-header-count":base+"-view-header-selected-count"}>{selectedCount} / {left?raw.length:options.length}</span>
          {!left && <button type="button" className={clearText==="" ? base+"-view-header-clear-btn" : base+"-view-header-clear-text"}
            aria-label={clearText==="" ? t("transfer.clear") : undefined} disabled={blocked || !raw.length} onClick={clear}>
            {clearText==="" ? <IconDelete /> : clearText ?? t("transfer.clear")}</button>}
        </>}
      </div>
      {(showSearch || (left?sourceFilterable:targetFilterable)) && <div className={base+"-view-search"}><input {...searchProps}
        type="search" aria-label={searchProps?.["aria-label"] ?? heading} disabled={blocked || searchProps?.disabled} value={query}
        placeholder={(left?sourceFilterPlaceholder:targetFilterPlaceholder) ?? searchProps?.placeholder}
        onChange={e=>{searchProps?.onChange?.(e);const q=e.target.value;setQueries(old=>({...old,[side]:q}));onSearch?.(q,side);}}/></div>}
      <div className={base+"-view-body"}>{items.length===0 ? <Empty className={base+"-view-empty"}/> : custom ? custom({data:items,selectedKeys:keys,onSelect:select}) :
        virtualScroll && (left || !targetDraggable) ? <VirtualList key={query} data={items} contentRole="presentation"
          options={{itemKey:"value",height:"100%",estimatedSize:36}} renderItem={({item,index})=>renderRow(item,index)}/> :
        <div style={{height:"100%",overflowY:"auto"}} className={!left && targetDraggable?base+"-view-draggable-list":base+"-view-list"}>{items.map(renderRow)}</div>}</div>
    </section>;
  }
  const description=describe(attrs["aria-describedby"]);
  const formLabel = settings.labelTarget ? undefined : settings.labelId;
  const labelledBy = "aria-labelledby" in attrs ? attrs["aria-labelledby"]
    : "aria-label" in attrs || attrs.role === "presentation" || attrs.role === "none" ? undefined : formLabel;
  return <div data-form-composite={settings.hasOuterLabel ? "" : undefined} {...attrs} id={controlId} className={[base,blocked && base+"-disabled",className].filter(Boolean).join(" ")}
    role={attrs.role ?? (attrs["aria-label"] || attrs["aria-labelledby"] || formLabel || description ? "group" : undefined)}
    aria-labelledby={labelledBy} aria-describedby={description}>{renderPanel("source")}{renderPanel("target")}
    {rename && (
      <TransferRenameDialog
        key={String(typeof rename.value) + ":" + String(rename.value)}
        initialText={rename.initialText}
        english={!!english}
        ownedPopupClass={ownedPopupClass}
        dir={attrs.dir === "rtl" ? "rtl" : attrs.dir === "ltr" ? "ltr" : undefined}
        onClose={() => setRename(undefined)}
        onConfirm={saveName}
      />
    )}</div>;
}
