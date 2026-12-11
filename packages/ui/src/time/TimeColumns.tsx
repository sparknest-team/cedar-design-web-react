"use client";
import { Scrollbar } from "../scrollbar";
import { anchorDirection } from "../trigger/anchor-direction";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, type KeyboardEvent } from "react";
import { getClockColumns, changeTimeUnit, type ClockColumn, type ListRules } from "./time-columns";
import type { TimeValue } from "./time-value";
import { alignTimeOption, scrollTimeOption } from "./scroll-column";
import { findVerticalTimeOption } from "./option-navigation";

function Column({column,prefix,visible,overlayScrollbar,onSelect}: {column:ClockColumn; prefix:string; visible:boolean; overlayScrollbar?:boolean; onSelect:(v:number|string)=>void}) {
  const list=useRef<HTMLUListElement>(null);
  const selected=column.options.find(v=>v.selected)?.value;
  const selectedIndex=column.options.findIndex(v=>v.selected);
  const aligned=useRef(false);
  useLayoutEffect(()=>{
    const el=list.current?.parentElement;
    if (!el || !visible) {aligned.current=false;return;}
    const item=el.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!item) {aligned.current=false;return;}
    const release = alignTimeOption(el, item, !!overlayScrollbar, aligned.current ? 100 : 0);
    aligned.current = true;
    return release;
  },[selected,selectedIndex,visible,overlayScrollbar]);
  function activate(option: ClockColumn["options"][number], element: HTMLLIElement) {
    if (!visible || option.disabled) return;
    const column = list.current?.parentElement;
    if (column && overlayScrollbar && option.selected) scrollTimeOption(column, element, true);
    onSelect(option.value);
  }
  const options = <ul ref={list} role="listbox" aria-label={column.label}>
    {column.options.map(option=><li key={option.value} role="option" tabIndex={option.disabled?-1:0}
      aria-selected={option.selected} aria-disabled={option.disabled}
      className={[prefix+"-cell",option.disabled && prefix+"-cell-disabled",option.selected && prefix+"-cell-selected"].filter(Boolean).join(" ")}
      onClick={event=>activate(option,event.currentTarget)}
      onKeyDown={event=>{
        if (event.defaultPrevented || !visible || option.disabled || event.nativeEvent.isComposing || event.keyCode===229 || event.ctrlKey || event.altKey || event.metaKey) return;
        if (event.key==="Enter" || event.key===" ") {event.preventDefault();activate(option,event.currentTarget);}
      }}><div className={prefix+"-cell-inner"}>{option.label}</div></li>)}
  </ul>;
  return overlayScrollbar
    ? <Scrollbar outerClass={prefix+"-column"} disableHorizontal style={{overflow:"hidden auto"}}>{options}</Scrollbar>
    : <div className={prefix+"-column"}>{options}</div>;
}

export function moveRangeFocus(event:KeyboardEvent<HTMLDivElement>) {
  if (event.key!=="ArrowLeft" && event.key!=="ArrowRight") return;
  moveFocus(event,":scope > .c-timepicker-range-panel > div [role=listbox]");
}
function moveFocus(event:KeyboardEvent<HTMLDivElement>,selector=":scope > div [role=listbox]") {
  if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || event.nativeEvent.isComposing || event.keyCode===229) return;
  const target=(event.target as HTMLElement).closest<HTMLElement>('[role=option]');
  const column=target?.closest<HTMLElement>('[role=listbox]');
  if (!target || !column) return;
  const lists=Array.from(event.currentTarget.querySelectorAll<HTMLElement>(selector)).filter(list=>!list.matches(':disabled,[aria-disabled="true"]'));
  if (!lists.includes(column)) return;
  let next:HTMLElement | undefined;
  switch(event.key) {
    case "ArrowUp":
    case "ArrowDown":
    case "Home":
    case "End":
      next = findVerticalTimeOption(column, target, event.key);
      break;
    case "ArrowLeft": case "ArrowRight": {
      const dir=anchorDirection(column);
      const step=(event.key==="ArrowRight")!==(dir==="rtl") ? 1 : -1;
      for (let nextIndex=lists.indexOf(column)+step; lists[nextIndex]; nextIndex+=step) {
        const candidates=Array.from(lists[nextIndex]!.querySelectorAll<HTMLElement>('[role=option]:not([aria-disabled=true]):not(:disabled)'));
        next=candidates.find(el=>el.getAttribute("aria-selected")==="true") ?? candidates[0];
        if (next) break;
      }
      break;
    }
    default: return;
  }
  // Horizontal keys can continue into the adjacent range panel.
  if (!next && (event.key==="ArrowLeft" || event.key==="ArrowRight")) return;
  event.preventDefault();
  event.stopPropagation();
  next?.focus();
}
export function TimeColumns({ value, readValue, rules, prefix, visible = true, overlayScrollbar, onSelect }: {
  value?: TimeValue;
  readValue?: () => TimeValue | undefined;
  rules: ListRules;
  prefix: string;
  visible?: boolean;
  overlayScrollbar?: boolean;
  onSelect(value: string): void;
}) {
  return <div className={prefix} onKeyDown={moveFocus}>{getClockColumns(value,rules).map(column=>
    <Column key={column.unit} column={column} prefix={prefix} visible={visible} overlayScrollbar={overlayScrollbar} onSelect={v=>{
      const current = readValue ? readValue() : value;
      const output = changeTimeUnit(current, column.unit, v, rules);
      if (output!==undefined) onSelect(output);
    }}/>)}</div>;
}
