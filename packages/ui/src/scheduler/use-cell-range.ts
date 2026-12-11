"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {useRef,useState,type PointerEvent as ReactPointerEvent,type MouseEvent as ReactMouseEvent} from "react";
import {getSchedulerCellDate,getSchedulerSelectionRange,type SchedulerRange} from "./core";
import type {TimeColumn} from "./TimeGrid";

interface RangeOptions {
  columns:TimeColumn[];
  enabled:boolean;
  startHour:number;
  endHour:number;
  step:number;
  snap:number;
  dir?:"ltr"|"rtl";
  create?:(start:Date,end:Date,resourceId?:string)=>void;
}
export function useCellRange({columns,enabled,startHour,endHour,step,snap,dir,create}:RangeOptions){
  const root=useRef<HTMLDivElement>(null),cancel=useRef<(()=>void)|null>(null);
  const touch=useRef<((event:TouchEvent)=>void)|null>(null);
  const suppress=useRef(false),clickTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  const [selection,setSelection]=useState<{key:string;range:SchedulerRange}|null>(null);
  const onCreate=useRef(create);
  useLayoutEffect(()=>{onCreate.current=create;},[create]);
  useLayoutEffect(()=>()=>{cancel.current?.();clearTimeout(clickTimer.current);suppress.current=false;},
    [columns,enabled,startHour,endHour,step,snap,dir]);
  useLayoutEffect(()=>{
    const host=root.current;
    if(!host || !enabled)return;
    // Register before touchstart so a long press can claim a subsequent drag.
    const track=(event:TouchEvent)=>touch.current?.(event);
    host.addEventListener("touchstart",track,{passive:true});
    host.addEventListener("touchmove",track,{passive:false});
    return ()=>{
      host.removeEventListener("touchstart",track);
      host.removeEventListener("touchmove",track);
    };
  },[enabled]);
  function begin(pointer:ReactPointerEvent<HTMLButtonElement>,column:TimeColumn){
    if(!enabled || column.resource?.disabled || pointer.button!==0 || pointer.isPrimary===false || pointer.defaultPrevented)return;
    cancel.current?.();
    clearTimeout(clickTimer.current);suppress.current=false;
    const host=root.current,origin=pointer.currentTarget,doc=origin.ownerDocument,win=doc.defaultView;
    if(!host || !win)return;
    const id=pointer.pointerId,x=pointer.clientX,y=pointer.clientY;
    const isTouch=pointer.pointerType==="touch";
    let armed=!isTouch,hold:ReturnType<typeof setTimeout>|undefined;
    let selected:SchedulerRange|undefined;
    function resolve(element:HTMLElement,clientY:number){
      const rect=element.getBoundingClientRect();
      return getSchedulerCellDate(element.dataset.schedulerDate!,step,rect.height ? (clientY-rect.top)/rect.height : 0,snap);
    }
    const from=resolve(origin,y);
    function stop(){
      clearTimeout(hold);
      doc.removeEventListener("pointermove",move,true);
      doc.removeEventListener("pointerup",up,true);
      doc.removeEventListener("pointercancel",abort,true);
      doc.removeEventListener("keydown",key);
      win?.removeEventListener("blur",stop);
      if(cancel.current===stop){cancel.current=null;touch.current=null;setSelection(null);}
    }
    function move(event:PointerEvent){
      if(cancel.current!==stop || event.pointerId!==id)return;
      const distance=Math.hypot(event.clientX-x,event.clientY-y);
      if(!armed){if(distance>=8)stop();return;}
      if(!selected && distance<5)return;
      const cell=doc.elementsFromPoint(event.clientX,event.clientY).map(el=>el.closest<HTMLElement>("[data-scheduler-column]"))
        .find(el=>el && host?.contains(el) && el.dataset.schedulerColumn===column.key);
      if(!cell || cancel.current!==stop)return;
      const to=resolve(cell,event.clientY);
      if(cancel.current!==stop)return;
      event.preventDefault();
      selected=getSchedulerSelectionRange(from,to,snap);
      const boundary=new Date(column.date);boundary.setHours(endHour,0,0,0);
      if(selected.end>boundary)selected.end=boundary;
      setSelection({key:column.key,range:selected});
    }
    function up(event:PointerEvent){
      if(event.pointerId!==id || cancel.current!==stop)return;
      stop();
      if(!selected)return;
      suppress.current=true;
      clickTimer.current=setTimeout(()=>{suppress.current=false;},0);
      onCreate.current?.(selected.start,selected.end,column.resource?.id);
    }
    function abort(event:PointerEvent){if(event.pointerId===id)stop();}
    function key(event:KeyboardEvent){if(event.key==="Escape")stop();}
    cancel.current=stop;
    if(isTouch){
      touch.current=event=>{
        if(event.touches.length>1)stop();
        else if(event.type==="touchmove" && armed && event.cancelable)event.preventDefault();
      };
      hold=setTimeout(()=>{armed=true;},350);
    }
    doc.addEventListener("pointermove",move,{capture:true,passive:false});
    doc.addEventListener("pointerup",up,true);
    doc.addEventListener("pointercancel",abort,true);
    doc.addEventListener("keydown",key);
    win.addEventListener("blur",stop);
  }
  function captureClick(event:ReactMouseEvent){
    if(suppress.current){event.preventDefault();event.stopPropagation();}
  }
  return {root,selection,begin,captureClick};
}
