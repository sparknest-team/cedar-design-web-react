import { unitSequence, clockHour } from "../_utils/picker-data";
import { resolveTimeFormat } from "./time-format";
import { isClockOutsideBounds } from "./time-rules";
import { parseTimeValue, fromClockValue, type FormattedTimeRules, type TimeValue } from "./time-value";

export type TimeUnit = "hour" | "minute" | "second" | "ampm";
export interface TimeOption { value: number | string; label: string; disabled: boolean; selected: boolean }
export interface ClockColumn { unit: TimeUnit; label: string; options: TimeOption[] }
export interface ListRules extends FormattedTimeRules { hideDisabledOptions?: boolean; disabled?: boolean }

export function getClockColumns(value: TimeValue | undefined, rules: ListRules): ClockColumn[] {
  const parsed=parseTimeValue(value,rules);
  const config=resolveTimeFormat(rules);
  const hour=parsed?.hour(), minute=parsed?.minute(), second=parsed?.second();
  const pm=(hour ?? 0)>=12;
  const columns: ClockColumn[]=[];
  function append(unit: Exclude<TimeUnit,"ampm">, label: string, values: number[], selected: number | undefined,
    disabled: (candidate:number)=>boolean, display=(v:number)=>v) {
    const options=values.map(v=>({value:display(v),label:String(display(v)).padStart(2,"0"),selected:v===selected,disabled:disabled(v)}))
      .filter(v=>!rules.hideDisabledOptions || !v.disabled).map(v=>({...v,disabled:Boolean(rules.disabled || v.disabled)}));
    columns.push({unit,label,options});
  }
  if (config.columns.includes("H") || config.columns.includes("h")) {
    const unavailable=rules.disabledHours?.() ?? [];
    append("hour","Hours",unitSequence(24,rules.step?.hour).filter(v=>!config.use12Hours || (v>=12)===pm),hour,
      v=>unavailable.includes(v) || isClockOutsideBounds({hour:v,minute:0,second:0},rules.min,rules.max,"hour"),
      v=>config.use12Hours ? v%12 || 12 : v);
  }
  if (config.columns.includes("m")) {
    const unavailable=rules.disabledMinutes?.(hour) ?? [];
    append("minute","Minutes",unitSequence(60,rules.step?.minute),minute,v=>unavailable.includes(v) ||
      (hour!==undefined && isClockOutsideBounds({hour,minute:v,second:0},rules.min,rules.max,"minute")));
  }
  if (config.columns.includes("s")) {
    const unavailable=rules.disabledSeconds?.(hour,minute) ?? [];
    append("second","Seconds",unitSequence(60,rules.step?.second),second,v=>unavailable.includes(v) ||
      (hour!==undefined && minute!==undefined && isClockOutsideBounds({hour,minute,second:v},rules.min,rules.max)));
  }
  if (config.use12Hours) columns.push({unit:"ampm",label:"AM/PM",options:["am","pm"].map(v=>({
    value:v,label:config.columns.includes("A") ? v.toUpperCase() : v,selected:v===(pm?"pm":"am"),disabled:Boolean(rules.disabled),
  }))});
  return columns;
}

export function changeTimeUnit(current: TimeValue | undefined, unit: TimeUnit, value: number | string, rules: ListRules) {
  const parsed=parseTimeValue(current,rules), config=resolveTimeFormat(rules);
  const hour=parsed?.hour() ?? 0, minute=parsed?.minute() ?? 0, second=parsed?.second() ?? 0;
  let nextHour=hour;
  if (unit==="hour") nextHour=clockHour(Number(value),config.use12Hours ? (hour>=12?"pm":"am") : undefined);
  if (unit==="ampm") nextHour=clockHour(hour,value==="pm"?"pm":"am");
  return fromClockValue([nextHour,unit==="minute"?value:minute,unit==="second"?value:second].join(":"),rules);
}
