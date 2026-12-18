"use client";
import { inertAttribute } from "../_utils/inert";
import { PreviewContent } from "./PreviewContent";
import {useMemo,useState,type CSSProperties,type ReactNode} from "react";
import {useEventDrag} from "./use-event-drag";
import {EventCard} from "./EventCard";
import {Button} from "../button";
import {Popover} from "../popover";
import {addSchedulerDays,isSchedulerEventInRange,schedulerDate,schedulerDateKey,type SchedulerEvent} from "./core";
import type {SchedulerMessages} from "./locale";

interface MonthViewProps {
  dir?:"ltr"|"rtl";
  days:Date[];
  date:Date;
  weekdayCount:number;
  locale:string;
  messages:SchedulerMessages;
  events:readonly SchedulerEvent[];
  previewEvent?:SchedulerEvent;
  monthLimit:number;
  disabled?:boolean;
  locked?:boolean;
  selectionMode?:boolean;
  selectedKeys?:readonly string[];
  onCreate:(day:Date)=>void;
  onMove?:(event:SchedulerEvent)=>void;
  onSelect:(event:SchedulerEvent)=>void;
  renderEvent?:(event:SchedulerEvent)=>ReactNode;
}
export function MonthView({dir,previewEvent,days,date,weekdayCount,locale,messages,events,monthLimit,disabled,locked,selectionMode,
  selectedKeys=[],onCreate,onMove,onSelect,renderEvent}:MonthViewProps){
  const drag=useEventDrag(days,events,!!(disabled || locked || selectionMode || !onMove),(_,event)=>onMove?.(event),{dir});
  const preview=drag.preview ?? previewEvent;
  const [openDay,setOpenDay]=useState("");
  const format=useMemo(()=>({
    weekday:new Intl.DateTimeFormat(locale,{weekday:"short"}),
    day:new Intl.DateTimeFormat(locale,{month:"short",day:"numeric",weekday:"short"}),
    time:new Intl.DateTimeFormat(locale,{hour:"2-digit",minute:"2-digit",hour12:false}),
  }),[locale]);
  function eventText(event:SchedulerEvent){
    const time=event.allDay ? messages.allDay : event.start==null ? "" : format.time.format(schedulerDate(event.start));
    return [time,event.title].filter(Boolean).join(" ");
  }
  return <div ref={drag.root} className="c-scheduler__month"
    onPointerDownCapture={drag.resetClick}
    onClickCapture={drag.captureClick} style={{"--c-scheduler-weekday-count":weekdayCount} as CSSProperties}>
    {days.slice(0,weekdayCount).map(day=><div key={"heading-"+schedulerDateKey(day)} className="c-scheduler__month-heading">{format.weekday.format(day)}</div>)}
    {days.map(day=>{
      const key=schedulerDateKey(day),end=addSchedulerDays(day,1),label=format.day.format(day);
      const items=events.filter(event=>isSchedulerEventInRange(event,{start:day,end}));
      return <div key={key} data-scheduler-date={day.toISOString()}
        className={["c-scheduler__month-cell",day.getMonth()!==date.getMonth() && "c-scheduler__month-cell--outside"].filter(Boolean).join(" ")}
        onDragOver={e=>{if(!locked && !disabled && !selectionMode)e.preventDefault();}}
        onDrop={e=>{e.preventDefault();drag.finish({date:day});}}
        onClick={e=>{if(!locked && !disabled && e.target===e.currentTarget)onCreate(day);}}>
        <Button variant="text" size="sm" elevation={false} ripple={false} className="c-scheduler__month-date" disabled={disabled || locked}
          aria-label={messages.add+": "+label} onClick={()=>onCreate(day)}>{day.getDate()}</Button>
        {items.slice(0,monthLimit).map(event=><EventCard key={event.id} event={event} compact label={eventText(event)}
          locked={locked || disabled || selectionMode || !onMove} disabled={disabled} selected={selectionMode ? selectedKeys.includes(event.id) : undefined}
          onPointerDown={e=>drag.beginPointer(e,event)} onDragStart={e=>drag.beginDrag(e,event)} onDragEnd={drag.stop} onSelect={onSelect}>
          {renderEvent ? renderEvent(event) : <span>{eventText(event)}</span>}
        </EventCard>)}
        {items.length>monthLimit && <Popover trigger="click" title={label} contentClass="c-scheduler__month-more-content"
          open={openDay===key && !disabled} onOpenChange={next=>setOpenDay(next ? key : "")}
          content={items.map(event=><Button key={event.id} variant="text" block disabled={disabled}
            className={selectionMode && selectedKeys.includes(event.id) ? "c-scheduler__month-more-event c-scheduler__event--selected" : "c-scheduler__month-more-event"}
            aria-pressed={selectionMode ? selectedKeys.includes(event.id) : undefined}
            onClick={()=>{setOpenDay("");onSelect(event);}}>{eventText(event)}</Button>)}>
          <Button variant="text" size="sm" className="c-scheduler__month-more" disabled={disabled}>
            {messages.moreEvents.replace("{count}",String(items.length-monthLimit))}</Button></Popover>}
        {preview && isSchedulerEventInRange(preview,{start:day,end}) &&
          <div className="c-scheduler__event c-scheduler__drag-preview" {...inertAttribute} aria-hidden="true">
            <PreviewContent event={preview} locale={locale} messages={messages} renderEvent={renderEvent ?? eventText} /></div>}
      </div>;
    })}
  </div>;
}
