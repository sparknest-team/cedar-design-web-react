"use client";
import { cloneEditorValue } from "../_components/clone-editor-value";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { timePickerProps, timeRangePickerProps } from "./props";
import { createContext, forwardRef, Fragment, useContext, useRef, useState, type HTMLAttributes, type ReactNode } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { RangeEndpointSwitch } from "../_components/picker-field/RangeEndpointSwitch";
import { RangeClockPanel } from "./RangeClockPanel";
import { RangeEndpointContext } from "./range-endpoint";
import { Button } from "../button";
import { useConfig } from "../config-provider/context";
import { useI18n } from "../locale";
import { TimeColumns, moveRangeFocus } from "./TimeColumns";
import type { ListRules } from "./time-columns";
import { getTimeCommitValue } from "./time-commit";
import { useImmediateTimeCommit } from "./use-immediate-time-commit";
import { formatTimeValue, isFormattedTimeAllowed, parseTimeValue, toClockValue, type TimeValue } from "./time-value";

type RangeDraft = (TimeValue | undefined)[];
type Draft = TimeValue | RangeDraft | undefined;
type RangeSelect = (next:(string|undefined)[],dates:(Date|undefined)[])=>void;
type SingleEvent = (next:string,date:Date)=>void;
type RangeCommit = (next:string[],dates:Date[])=>void;
interface PanelProps extends ListRules, Omit<HTMLAttributes<HTMLDivElement>,"onSelect"|"onChange"|"defaultValue"|"children"> {
  readOnly?:boolean;
  disableConfirm?:boolean;
  showNextDay?:boolean;
  renderExtra?:()=>ReactNode;
}
interface Actions<T> { value?: T; canConfirm:boolean; confirm():boolean }
interface SingleProps extends PanelProps {
  rangeGrouping?:never;
  type?:"time"; value?:TimeValue; defaultValue?:TimeValue;
  onSelect?:SingleEvent; onChange?:SingleEvent; onValueChange?: (value: string) => void; onConfirm?:SingleEvent;
  renderActions?:(scope:Actions<TimeValue>)=>ReactNode;
}
export interface TimeRangePickerProps extends PanelProps {
  rangeGrouping?:"endpoint" | "part";
  value?:RangeDraft; defaultValue?:RangeDraft;
  onSelect?:RangeSelect; onChange?:RangeCommit; onValueChange?: (value: string[]) => void; onConfirm?:RangeCommit;
  renderActions?:(scope:Actions<RangeDraft>)=>ReactNode;
}
export type TimePickerProps = SingleProps | (TimeRangePickerProps & {type:"time-range"});

export function sameTimeInput(left:Draft|null,right:Draft|null):boolean {
  if(Array.isArray(left) && Array.isArray(right)) return left.length===right.length && Array.from(left).every((v,i)=>sameTimeInput(v,right[i]));
  return left instanceof Date && right instanceof Date ? Object.is(left.getTime(),right.getTime()) : Object.is(left,right);
}

export const HostedTimePanel = createContext<(() => boolean) | undefined>(undefined);

const PickerControl = forwardRef<HTMLDivElement, TimePickerProps>(function TimePicker(props, ref) {
  const {type="time",value,defaultValue,readOnly,disabled,disableConfirm,showNextDay,rangeGrouping="part",renderExtra,format,use12Hours,
    defaultFormat,step,min,max,disabledHours,disabledMinutes,disabledSeconds,hideDisabledOptions,className,
    onSelect:_select,onValueChange:_update,onChange:_change,onConfirm:_confirm,renderActions:_actions,...attrs}=props;
  const rules={format,defaultFormat,use12Hours,step,min,max,disabledHours,disabledMinutes,disabledSeconds,hideDisabledOptions,disabled:disabled||readOnly,showNextDay};
  const {t}=useI18n();
  const prefix = (useConfig().prefixCls ?? "c") + "-timepicker";
  const controlled=Object.hasOwn(props,"value");
  const [local,setLocal]=useState<Draft>(() => controlled ? undefined : cloneEditorValue(defaultValue));
  if (controlled && local !== undefined) setLocal(undefined);
  const model=controlled ? value : local;
  const [previous,setPrevious]=useState(() => cloneEditorValue(model));
  const [draft,setDraft]=useState(() => cloneEditorValue(model));
  const latestDraft = useRef(draft);
  useLayoutEffect(() => {
    latestDraft.current = draft;
  }, [draft]);
  const fieldEndpoint=useContext(RangeEndpointContext);
  const canInteract = useContext(HostedTimePanel);
  const [localIndex,setLocalIndex]=useState(0);
  const active=fieldEndpoint?.index ?? localIndex;
  function setActive(index: number) {
    if (canInteract?.() !== false) (fieldEndpoint?.setIndex ?? setLocalIndex)(index);
  }
  const [previousType,setPreviousType]=useState(type);
  if (!sameTimeInput(previous,model) || previousType!==type) {
    setPrevious(cloneEditorValue(model));
    setDraft(cloneEditorValue(model));
    setPreviousType(type);
    if (previousType!==type) setLocalIndex(0);
  }
  const range=props.type==="time-range";
  const sides=Array.isArray(draft) ? draft : [];
  const single=Array.isArray(draft) ? undefined : draft;
  const committed=getTimeCommitValue(draft,rules,range);
  const canConfirm=!rules.disabled && committed!==undefined;
  function commit(candidate:Draft) {
    if (rules.disabled || canInteract?.() === false) return false;
    const output=getTimeCommitValue(candidate,rules,range);
    if (output===undefined) return false;
    const previousOutput=Array.isArray(model) ? model.map(v=>formatTimeValue(v,rules)) : formatTimeValue(model,rules);
    const changed=!sameTimeInput(output,previousOutput);
    if(changed && !controlled) setLocal(output);
    if (props.type==="time-range" && Array.isArray(output)) {
      const dates=output.map(v=>parseTimeValue(v,rules)!.toDate());
      if(changed) {
        props.onValueChange?.([...output]);
        props.onChange?.([...output],dates);
      }
      props.onConfirm?.(output,dates);
    } else if (props.type!=="time-range" && typeof output==="string") {
      const date=parseTimeValue(output,rules)!.toDate();
      if(changed) {
        props.onValueChange?.(output);
        props.onChange?.(output,date);
      }
      props.onConfirm?.(output,date);
    }
    return true;
  }
  const { publishSelection, confirmSelection } = useImmediateTimeCommit(previous, !!disableConfirm, commit);
  const confirmDraft = () => confirmSelection(latestDraft.current);
  function stageDraft(next: Draft) {
    latestDraft.current = next;
    setDraft(next);
  }
  function readTime(index: number) {
    const current = latestDraft.current;
    return Array.isArray(current) ? current[index] : current;
  }
  function select(index:number, next:string) {
    if (rules.disabled || canInteract?.() === false) return;
    if(props.type==="time-range") setActive(index);
    if(!isFormattedTimeAllowed(next,rules)) return;
    if(props.type==="time-range") {
      const current = latestDraft.current;
      const endpoints = Array.isArray(current) ? current : [];
      const updated=Array.from(endpoints,v=>formatTimeValue(v,rules));
      updated[index]=next;
      if(endpoints.some((v,i)=>i!==index && v!==undefined && !isFormattedTimeAllowed(v,rules))) return;
      stageDraft(updated);
      publishSelection(updated, () => props.onSelect?.(Array.from(updated), Array.from(updated, v => parseTimeValue(v, rules)?.toDate())));
    } else {
      stageDraft(next);
      publishSelection(next, () => props.onSelect?.(next, parseTimeValue(next, rules)!.toDate()));
    }
  }
  const start=toClockValue(sides[0],rules), end=toClockValue(sides[1],rules);
  const nextDayLabel = showNextDay && start && end && end < start ? t("datePicker.nextDay") : undefined;
  const customActions=props.type==="time-range" ? props.renderActions?.({value:Array.isArray(draft)?draft:undefined,canConfirm,confirm:confirmDraft}) :
    props.renderActions?.({value:single,canConfirm,confirm:confirmDraft});
  const footer=<>{renderExtra && <div className={prefix+"-footer-extra-wrapper"}>{renderExtra()}</div>}
    {(!disableConfirm || props.renderActions) && <div className={prefix+"-footer-btn-wrapper"}>
      {props.renderActions ? customActions : <>
        {!range && <Button size="xs" disabled={rules.disabled} onClick={()=>{const now=formatTimeValue(new Date(),rules);if(now)select(0,now);}}>{t("datePicker.now")}</Button>}
        <Button size="xs" variant="text" disabled={!canConfirm} onClick={confirmDraft}>{t("datePicker.confirmButtonText")}</Button>
      </>}
    </div>}</>;
  return <div {...attrs} ref={ref} className={[prefix+"-container",className].filter(Boolean).join(" ")}>
    {range ? <div className={prefix+"-range"}>
      {rangeGrouping==="endpoint" && <RangeEndpointSwitch active={active} onActivate={setActive}
        endpoint={i=>({description:t(i===0?"datePicker.startTime":"datePicker.endTime"), disabled:rules.disabled,
          value:<>{formatTimeValue(sides[i],rules) || "—"}{i===1 && nextDayLabel && <span> {nextDayLabel}</span>}</>})}/>}
      <div className="c-timepicker-range-wrapper" onKeyDown={moveRangeFocus}>{(rangeGrouping==="endpoint" ? [active] : [0,1]).map((i,position)=>
      <Fragment key={i}>{position>0 && <span className="c-timepicker-range-separator">{t("datePicker.rangeSeparator")}</span>}
      <RangeClockPanel label={t(i===0?"datePicker.startTime":"datePicker.endTime")}
        active={i===active} showTitle={rangeGrouping!=="endpoint"} disabled={rules.disabled}
        clock={formatTimeValue(sides[i],rules)} nextDayLabel={i===1 ? nextDayLabel : undefined} onActivate={()=>setActive(i)}>
        <TimeColumns prefix={prefix} rules={rules} value={sides[i]} readValue={() => readTime(i)} overlayScrollbar onSelect={next=>select(i,next)}/>
      </RangeClockPanel></Fragment>)}</div>{footer}</div> :
      <><TimeColumns prefix={prefix} rules={rules} value={single} readValue={() => readTime(0)} onSelect={next=>select(0,next)}/>{footer}</>}
  </div>;
});
const RangePickerControl = forwardRef<HTMLDivElement, TimeRangePickerProps>((props, ref) =>
  <PickerControl {...props} ref={ref} type="time-range"/>);
export const TimePicker = withPropsDefaults<TimePickerProps, HTMLDivElement>(PickerControl, timePickerProps);
export const TimeRangePicker = withPropsDefaults<TimeRangePickerProps, HTMLDivElement>(RangePickerControl, timeRangePickerProps);
