"use client";
import { inertAttribute } from "../_utils/inert";
import { EventCard } from "./EventCard";
import { PreviewContent } from "./PreviewContent";
import {useMemo,useState,type CSSProperties,type ReactNode} from "react";
import {useEventDrag} from "./use-event-drag";
import {useCellRange} from "./use-cell-range";
import {Popover} from "../popover";
import {Button} from "../button";
import {addSchedulerDays,getSchedulerNowPosition,isSchedulerEventInRange,layoutSchedulerEvents,schedulerDate,schedulerDateKey,
  type SchedulerEvent,type SchedulerEventLayout,type SchedulerLayoutItem,type SchedulerResource} from "./core";
import type {SchedulerMessages} from "./locale";

export interface TimeColumn {key:string;date:Date;label:string;resource?:SchedulerResource}
interface TimeGridProps {
  columns:TimeColumn[];
  events:readonly SchedulerEvent[];
  previewEvent?:SchedulerEvent;
  startHour:number;
  endHour:number;
  step:number;
  dragToCreate?:boolean;
  snapDuration?:number;
  dir?:"ltr"|"rtl";
  onCreateRange?:(start:Date,end:Date,resourceId?:string)=>void;
  today?:Date;
  now?:Date;
  eventLayout?:SchedulerEventLayout;
  overlapEventLimit?:number;
  selectionMode?:boolean;
  selectedKeys?:readonly string[];
  disabled?:boolean;
  locked?:boolean;
  messages:SchedulerMessages;
  locale:string;
  isUnavailable?:(start:Date,end:Date,resourceId?:string)=>boolean;
  onCreate:(date:Date,resourceId:string|undefined,allDay:boolean)=>void;
  onModify?:(type:"move"|"resize",event:SchedulerEvent)=>void;
  onSelect:(event:SchedulerEvent)=>void;
  renderEvent?:(event:SchedulerEvent)=>ReactNode;
  renderResourceHeader?:(column:TimeColumn)=>ReactNode;
  renderColumnBackground?:(column:TimeColumn)=>ReactNode;
}
const cls=(name:string)=>"c-scheduler__"+name;
function atMinute(day:Date,minute:number){
  const time=new Date(day);
  time.setHours(0,minute,0,0);
  return time;
}
const clock=(minute:number)=>String(Math.floor(minute/60)).padStart(2,"0")+":"+String(minute%60).padStart(2,"0");
function cardPosition(item:SchedulerLayoutItem,start:number,duration:number,layout?:SchedulerEventLayout):CSSProperties{
  const custom=typeof layout==="function" ? layout({...item}) : undefined;
  const valid=custom && Number.isFinite(custom.left) && Number.isFinite(custom.width) && custom.left>=0 && custom.width>0 && custom.left+custom.width<=1;
  const stack=layout!==undefined && layout!=="columns" && item.columns>1;
  const offset=item.column/item.columns*100;
  return {top:(item.start-start)/duration*100+"%",height:(item.end-item.start)/duration*100+"%",
    ...(valid ? {left:custom.left*100+"%",width:custom.width*100+"%"} :
      {insetInlineStart:offset+"%",width:(stack ? 100-offset : 100/item.columns)+"%"}),
    ...(stack && {"--c-scheduler-stack-order":item.column,"--c-scheduler-stack-count":item.columns})};
}
function overlapGroups(items:SchedulerLayoutItem[]){
  const groups:{items:SchedulerLayoutItem[];start:number;end:number}[]=[];
  for(const item of [...items].sort((a,b)=>a.start-b.start)){
    const group=groups.at(-1);
    if(!group || item.start>=group.end)groups.push({items:[item],start:item.start,end:item.end});
    else{group.items.push(item);group.end=Math.max(group.end,item.end);}
  }
  return groups;
}
export function TimeGrid({previewEvent,columns,events,startHour,endHour,step,dragToCreate=false,snapDuration=step,dir,onCreateRange,today,now,eventLayout,overlapEventLimit,selectionMode,
  selectedKeys=[],disabled,locked,messages,locale,isUnavailable,onCreate,onModify,onSelect,renderEvent,renderResourceHeader,renderColumnBackground}:TimeGridProps){
  const drag=useCellRange({columns,enabled:dragToCreate && !disabled && !locked,startHour,endHour,step,snap:snapDuration,dir,create:onCreateRange});
  const resourceDirectory=useMemo(()=>new Map(columns.flatMap(({resource})=>resource ? [[resource.id,resource] as const] : [])),[columns]);
  const blocked=!!(disabled || locked || selectionMode || !onModify);
  const eventDrag=useEventDrag(columns,events,blocked,onModify,{snap:snapDuration,startHour,resources:resourceDirectory,host:drag.root,dir});
  const preview=eventDrag.preview ?? previewEvent;
  const start=startHour*60,duration=(endHour-startHour)*60;
  const minutes=useMemo(()=>Array.from({length:step>0 ? Math.ceil(duration/step) : 0},(_,i)=>start+i*step),[duration,start,step]);
  const [expanded,setExpanded]=useState(""),[focused,setFocused]=useState("");
  const time=useMemo(()=>new Intl.DateTimeFormat(locale,{hour:"2-digit",minute:"2-digit",hour12:false}),[locale]);
  const layouts=useMemo(()=>columns.map(column=>{
    const scoped=column.resource ? events.filter(event=>event.resourceIds?.includes(column.resource!.id)) : events;
    const range={start:column.date,end:addSchedulerDays(column.date,1)};
    return {column,allDay:scoped.filter(event=>event.allDay && isSchedulerEventInRange(event,range)),
      items:layoutSchedulerEvents(scoped,column.date,startHour,endHour)};
  }),[columns,events,startHour,endHour]);
  function eventLabel(event: SchedulerEvent) {
    const prefix = event.allDay ? messages.allDay : event.start == null ? "" : time.format(schedulerDate(event.start));
    return prefix ? prefix + " " + event.title : event.title;
  }
  function card(event:SchedulerEvent,column:TimeColumn,compact=false){
    const label = eventLabel(event);
    return <EventCard key={event.id} event={event} compact={compact} locked={blocked} disabled={disabled}
      label={event.allDay ? event.title : label} selected={selectionMode ? selectedKeys.includes(event.id) : undefined}
      onPointerDown={e=>eventDrag.beginPointer(e,event,column.resource)} onSelect={onSelect}
      onDragStart={e=>eventDrag.beginDrag(e,event,column.resource)} onDragEnd={eventDrag.stop}
      handles={!compact && !blocked && !event.readonly && !event.milestone && event.resizable!==false && (["start","end"] as const).map(edge=>{
        const resize=edge==="start" ? "start" : true;
        return <span key={edge} draggable={false} aria-hidden="true" title={edge==="start" ? messages.resizeStart : messages.resize}
          className={cls("resize")+(edge==="start" ? " "+cls("resize--start") : "")}
          onPointerDown={e=>{e.stopPropagation();eventDrag.beginPointer(e,event,column.resource,resize);}}
          onDragStart={e=>{e.stopPropagation();eventDrag.beginDrag(e,event,column.resource,resize);}} onDragEnd={eventDrag.stop}/>;
      })}>
      {renderEvent ? renderEvent(event) : <span>{label}</span>}
    </EventCard>;
  }
  const current=now && columns.map(column=>getSchedulerNowPosition(now,column.date,startHour,endHour)).find(p=>p!==undefined);
  return <div ref={drag.root} dir={dir} onPointerDownCapture={eventDrag.resetClick} onClickCapture={e=>{drag.captureClick(e);eventDrag.captureClick(e);}} className={cls("time-grid")} style={{"--c-scheduler-columns":columns.length} as CSSProperties}>
    <div className={cls("time-header")}><div className={cls("time-heading")}><span className={cls("time-gutter")}/>
      {columns.map(column=>{
        const active=today && schedulerDateKey(today)===schedulerDateKey(column.date);
        return <div key={column.key} data-scheduler-heading-date={column.date.toISOString()} aria-current={active ? "date" : undefined}
          className={[cls("column-heading"),active && cls("column-heading--today")].filter(Boolean).join(" ")} style={{color:column.resource?.color}}>
          {renderResourceHeader ? renderResourceHeader(column) : column.label}</div>;
      })}</div>
      <div className={cls("time-heading")}><span className={cls("time-gutter")}>{messages.allDay}</span>
        {layouts.map(({column,allDay})=>{
          const blocked=!!(locked || disabled || column.resource?.disabled);
          return <div key={column.key} className={cls("all-day")} data-scheduler-date={column.date.toISOString()} data-scheduler-resource={column.resource?.id}
            data-scheduler-all-day="true" tabIndex={blocked ? -1 : 0} role="button" aria-disabled={blocked} aria-label={messages.add+": "+column.label+" "+messages.allDay}
            onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();eventDrag.finish({date:column.date,resource:column.resource,allDay:true});}}
            onClick={e=>{if(!blocked && e.target===e.currentTarget)onCreate(column.date,column.resource?.id,true);}}
            onKeyDown={e=>{if(!blocked && !e.defaultPrevented && e.target===e.currentTarget && (e.key==="Enter" || e.key===" ")){
              e.preventDefault();onCreate(column.date,column.resource?.id,true);}}}>{allDay.map(event=>card(event,column,true))}
            {preview?.allDay && (!column.resource || preview.resourceIds?.includes(column.resource.id)) &&
              isSchedulerEventInRange(preview,{start:column.date,end:addSchedulerDays(column.date,1)}) &&
              <span {...inertAttribute} aria-hidden="true" className={cls("drag-preview")}><PreviewContent event={preview} locale={locale} messages={messages} renderEvent={renderEvent ?? eventLabel} /></span>}</div>;
        })}</div></div>
    <div className={cls("time-body")}><div className={cls("time-labels")}>
      {now && current!==undefined && <span className={cls("now-label")} style={{top:current+"%"}}>{time.format(now)}</span>}
      {minutes.map(minute=><div key={minute} className={cls("time-label")}>{clock(minute)}</div>)}</div>
      {layouts.map(({column,items})=>{
        const position=now && getSchedulerNowPosition(now,column.date,startHour,endHour);
        return <div key={column.key} className={cls("time-column")}>
          <div className={cls("column-background")}>{renderColumnBackground?.(column)}</div>
          {minutes.map(minute=>{
            const date=atMinute(column.date,minute),unavailable=isUnavailable?.(date,atMinute(column.date,Math.min(minute+step,endHour*60)),column.resource?.id);
            return <button type="button" key={minute} className={[cls("time-cell"),unavailable && cls("cell--unavailable")].filter(Boolean).join(" ")}
              title={unavailable ? messages.unavailable : undefined} aria-label={messages.add+": "+column.label+" "+clock(minute)}
              disabled={disabled || locked || column.resource?.disabled} data-scheduler-column={column.key}
              data-scheduler-date={date.toISOString()} data-scheduler-resource={column.resource?.id} data-scheduler-duration={step}
              data-scheduler-all-day="false" onDragOver={e=>e.preventDefault()}
              onDrop={e=>{e.preventDefault();eventDrag.finish({date,resource:column.resource,allDay:false});}} onPointerDown={e=>drag.begin(e,column)} onClick={()=>onCreate(date,column.resource?.id,false)}/>;
          })}
          {drag.selection?.key===column.key && <div aria-hidden="true" {...inertAttribute} className={cls("drag-preview")+" "+cls("range-selection")}
            style={{top:(drag.selection.range.start.getHours()*60+drag.selection.range.start.getMinutes()-start)/duration*100+"%",
              height:(+drag.selection.range.end-+drag.selection.range.start)/60000/duration*100+"%"}}>
            {time.format(drag.selection.range.start)} – {time.format(drag.selection.range.end)}</div>}
          {now && position!==undefined && <div role="img" className={cls("now-indicator")} aria-label={messages.currentTime+": "+time.format(now)} style={{top:position+"%"}}/>}
          <div className={cls("event-layer")}>{items.map(item=>{
            if(overlapEventLimit && item.column>=overlapEventLimit)return null;
            const unit=JSON.stringify([column.key,item.layoutUnitId ?? item.event.id]);
            return <div key={item.event.id} className={[cls("positioned-event"),item.columns>1 && eventLayout && eventLayout!=="columns" && cls("positioned-event--stack"),
              focused===unit && cls("positioned-event--group-focused")].filter(Boolean).join(" ")}
              onFocus={()=>setFocused(unit)} onBlur={()=>setFocused("")} style={cardPosition(item,start,duration,eventLayout)}>{card(item.event,column)}
              </div>;
          })}
          {preview && !preview.allDay && (!column.resource || preview.resourceIds?.includes(column.resource.id)) &&
            layoutSchedulerEvents([...items.map(item=>item.event).filter(event=>event.id!==preview!.id),preview],column.date,startHour,endHour)
              .filter(item=>item.event.id===preview!.id).map(item=><div key={item.event.id} {...inertAttribute} aria-hidden="true"
                className={cls("positioned-event")+" "+cls("drag-preview")} style={cardPosition(item,start,duration,eventLayout)}>
                <div className={cls("event")} style={{"--c-scheduler-event-color":item.event.color} as CSSProperties}><div className={cls("event-button")}>
                  <PreviewContent event={item.event} locale={locale} messages={messages} renderEvent={renderEvent ?? eventLabel} />
                </div></div></div>)}
          {!!overlapEventLimit && overlapGroups(items).map(group=>{
            const hidden=group.items.filter(item=>item.column>=overlapEventLimit).length;
            if(!hidden)return null;
            const id=JSON.stringify([column.key,...group.items.map(item=>item.event.id)]),label=messages.moreEvents.replace("{count}",String(hidden));
            const offset=overlapEventLimit/group.items[0].columns*100;
            return <div key={id} className={cls("overlap-more-position")} style={{top:(group.start-start)/duration*100+"%",height:(group.end-group.start)/duration*100+"%",insetInlineStart:offset+"%",width:(100-offset)+"%"}}>
              <Popover trigger="click" open={expanded===id && !disabled} title={label} onOpenChange={open=>setExpanded(open ? id : "")}
                content={<div className={cls("overlap-more-content")}>{group.items.map(({event})=><Button key={event.id} variant="text" block
                  className={selectionMode && selectedKeys.includes(event.id) ? cls("month-more-event") + " " + cls("event--selected") : cls("month-more-event")}
                  disabled={disabled} aria-pressed={selectionMode ? selectedKeys.includes(event.id) : undefined} onClick={()=>{setExpanded("");onSelect(event);}}>
                  {event.start!=null && time.format(schedulerDate(event.start))} {event.title}</Button>)}</div>}>
                <Button variant="text" size="xs" block disabled={disabled} className={cls("overlap-more")}>{label}</Button></Popover></div>;
          })}</div></div>;
      })}</div></div>;
}
