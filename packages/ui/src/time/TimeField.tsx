"use client";
import { IconClockCircle } from "@cedar-design/icons-react/icon-clock-circle";
import { isFieldBodyClick } from "../_components/picker-field/open-trigger";
import { panelPresentation, popupPresentation, type TimePanelPresentationProps, type TimePopupPresentationProps } from "./presentation-props";
import { splitDirectPickerAttributes, type InputFormAttributes } from "../_utils/input-form-attributes";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { timeProps, timeRangeProps } from "./props";
import { forwardRef, Fragment, useCallback, useContext, useId, useImperativeHandle, useRef, useState, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { isTabStop } from "../_utils/focusable";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useDirectPickerOpen } from "../_components/picker-field/use-direct-picker-open";
import { FieldEditor, type CommitGuard, type FieldEditorHandle } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { useConfig } from "../config-provider/context";
import { cloneEditorValue } from "../_components/clone-editor-value";
import { FieldDecorator } from "../_components/FieldDecorator";
import { FieldClearButton } from "../_components/FieldClearButton";
import { useRangeFieldLabel, useFieldEmptyValues, useFormField, mergeDescription } from "../form/context";
import { useI18n } from "../locale/runtime";
import { commonDefault } from "../locale/defaults/common";
import { datePickerDefault } from "../locale/defaults/date-picker";
import { fieldPresentationDefault } from "../locale/defaults/field-presentation";

const timeFieldLocale = { ...commonDefault, ...datePickerDefault, ...fieldPresentationDefault };
import type { TriggerProps } from "../trigger";
import { InternalTrigger } from "../trigger/Trigger";
import type { InputProps } from "../input/props";
import { InputFeedback } from "../input/InputFeedback";
import { InputGroupContext } from "../input/context";
import { RangeEndpointContext } from "./range-endpoint";
import { HostedTimePanel, sameTimeInput, TimePicker, TimeRangePicker, type TimePickerProps, type TimeRangePickerProps } from "./TimePicker";
import { getTimeCommitValue, type TimeCommitRules } from "./time-commit";
import { useDirectTimeClear } from "./use-direct-time-clear";
import { useTimeFieldConfirmation } from "./use-time-field-confirmation";
import { formatTimeValue, parseTimeValue, toClockValue, type TimeValue } from "./time-value";

export interface TimeInstance { focus(index?:number):void; blur():void }
export type TimeModelValue=TimeValue|null|undefined;
export type TimeRangeModelValue=(TimeValue|undefined)[]|null|undefined;
type EmptyValue<T> = T | (() => T);
function resolveTimeEmptyValue<T>(configured: EmptyValue<T> | undefined, fallback: T): T {
  const value = typeof configured === "function" ? (configured as () => T)() :
    configured === undefined ? fallback : configured;
  return Array.isArray(value) ? value.slice() as T : value;
}
type Decoration=Pick<InputProps,"size"|"variant"|"status"|"hint"|"loading"|"loadingMode"|"prefix"|"suffix"|"renderClearIcon">;
interface Common extends Omit<HTMLAttributes<HTMLDivElement>,"onChange"|"onSelect"|"defaultValue"|"prefix"|"children">, Decoration, TimeCommitRules, InputFormAttributes {
  ref?:Ref<TimeInstance>; open?:boolean; defaultOpen?:boolean; onOpenChange?:(open:boolean)=>void;
  clearable?:boolean; onClear?:()=>void; disabled?:boolean; readOnly?:boolean; inputEditable?:boolean;
  hideDisabledOptions?:boolean; disableConfirm?:boolean; popupProps?:TimePopupPresentationProps<Partial<TriggerProps>>; popupContainer?:TriggerProps["popupContainer"];
  openTriggerTarget?:"field"|"icon"; readPretty?:boolean; emptyValues?:readonly unknown[]; emptyText?:string;
  editMode?:"direct"|"click"|"dblclick";
  children?:ReactNode;
  renderSelected?:()=>ReactNode;
  renderSuffixIcon?:(scope:{focus:boolean;popupOpen:boolean})=>ReactNode;
  renderExtra?:()=>ReactNode;
}
export interface TimeProps extends Common {
  timePickerProps?: TimePanelPresentationProps<TimePickerProps>;
  renderActions?:(scope:{value?:TimeValue;canConfirm:boolean;confirm():boolean})=>ReactNode;
  beforeCommit?:CommitGuard<TimeModelValue>;
  value?:TimeModelValue; defaultValue?:TimeValue; emptyValue?:EmptyValue<TimeModelValue>; placeholder?:string;
  onChange?:(value:TimeModelValue,date:Date|undefined)=>void; onSelect?:(value:string,date:Date)=>void;
  renderRead?:(scope:{value:TimeModelValue;text:string})=>ReactNode;
}
export interface TimeRangeProps extends Common {
  rangeGrouping?:TimeRangePickerProps["rangeGrouping"];
  timeRangePickerProps?: TimePanelPresentationProps<TimeRangePickerProps>;
  renderActions?:TimeRangePickerProps["renderActions"];
  renderSeparator?:()=>ReactNode;
  beforeCommit?:CommitGuard<TimeRangeModelValue>;
  value?:TimeRangeModelValue; defaultValue?:(TimeValue|undefined)[]; emptyValue?:EmptyValue<TimeRangeModelValue>;
  placeholder?:string|readonly string[]; separator?:string;
  onChange?:(value:TimeRangeModelValue,dates:(Date|undefined)[]|undefined)=>void;
  onSelect?:(value:(string|undefined)[],dates:(Date|undefined)[])=>void;
  renderRead?:(scope:{value:TimeRangeModelValue;text:string})=>ReactNode;
}
type Props=(Omit<TimeProps, "ref"> & {range:false}) | (Omit<TimeRangeProps, "ref"> & {range:true});
function Field(props:Props & {instanceRef:Ref<TimeInstance>}) {
  const {range,instanceRef,children,renderSelected,editMode,beforeCommit:_guard,value:supplied,defaultValue,emptyValue,open:suppliedOpen,defaultOpen,onOpenChange,clearable=true,
    onClear,readOnly,disabled,inputEditable=true,hideDisabledOptions,disableConfirm,popupProps,popupContainer,
    openTriggerTarget="field",placeholder,readPretty,emptyValues,emptyText,renderExtra,renderSuffixIcon,renderActions:_actions,format,defaultFormat,
    use12Hours,step,min,max,disabledHours,disabledMinutes,disabledSeconds,showNextDay,renderRead:_read,onChange:_change,onSelect:_select,
    size,variant,status,hint,loading,loadingMode,prefix,suffix,
    renderClearIcon,id,className,style,"aria-label":label,"aria-describedby":describedBy,"aria-labelledby":labelledBy,...rest}=props;
  const {separator=" ~ ",renderSeparator,timePickerProps,timeRangePickerProps,rangeGrouping,...fieldAttrs}=rest as typeof rest &
    Pick<TimeProps,"timePickerProps"> & Pick<TimeRangeProps,"timeRangePickerProps"|"separator"|"renderSeparator"|"rangeGrouping">;
  const { input: native, root: directRoot } = splitDirectPickerAttributes(fieldAttrs);
  const attrs = children == null && !renderSelected ? directRoot : fieldAttrs;
  const presentation=range ? timeRangePickerProps : timePickerProps;
  const rules={format,defaultFormat,use12Hours,step,min,max,disabledHours,disabledMinutes,disabledSeconds,showNextDay};
  const config = useConfig();
  const group = useContext(InputGroupContext);
  const {settings,controlId}=useFormField(id);
  useFieldEmptyValues(settings, emptyValues);
  const resolvedVariant = variant ?? group?.variant ?? "outline";
  const resolvedSize = size ?? group?.size ?? settings.size ?? "md";
  const resolvedStatus = status ?? group?.status ?? settings.status;
  const resolvedInvalid = native["aria-invalid"] ?? (resolvedStatus === "danger" ? true : undefined);
  const rangeLabel = useRangeFieldLabel(controlId);
  const groupLabel = range && !renderSelected ? rangeLabel : undefined;
  const labelEndpoints = groupLabel && settings.labelTarget && label == null && labelledBy == null;
  const {t}=useI18n(timeFieldLocale);
  const [local,setLocal]=useState<TimeModelValue|TimeRangeModelValue>(defaultValue);
  const controlled=props.value!==undefined;
  const model=controlled?supplied:local;
  const empty=(emptyValues ?? settings.emptyValues ?? [null,undefined,""]).includes(model) || (Array.isArray(model) && !model.length);
  const values=empty?[]:Array.isArray(model)?model:[model];
  const sides=range?[0,1]:[0];
  const placeholders=sides.map(i=>typeof placeholder==="string"?placeholder:placeholder?placeholder[i]??"":t(range?(i===0?"datePicker.startTime":"datePicker.endTime"):"datePicker.placeholder.time"));
  const texts=sides.map(i=>formatTimeValue(values[i],rules) ?? "");
  const locked=disabled ?? group?.disabled ?? settings.disabled ?? false;
  const readonly=readOnly ?? group?.readOnly ?? settings.readOnly ?? false;
  const blocked=locked||readonly;
  const mode=editMode ?? settings.editMode ?? "direct";
  const editor=useRef<FieldEditorHandle>(null);
  const pretty=readPretty ?? settings.readPretty;
  const { open, setOpen, reference, setReference, disabledByFieldset, canInteract } = useDirectPickerOpen(
    suppliedOpen, defaultOpen, blocked || Boolean(pretty), onOpenChange, mode === "direct",
  );
  const confirmation = useTimeFieldConfirmation(mode === "direct" && open, range ? texts : texts[0]);
  const [typed,setTyped]=useState<string[]>();
  const [focused,setFocused]=useState(false);
  const [composing,setComposing]=useState(false);
  const [active,setActive]=useState(0);
  const [focusRangeEditor,setFocusRangeEditor]=useState(false);
  const requestedEndpoint=useRef<number | null>(null);
  const resetRangeEditor=useCallback(() => {
    requestedEndpoint.current=null;
    setActive(0);
  }, []);
  useLayoutEffect(() => {
    if (!focusRangeEditor) return;
    setFocusRangeEditor(false);
    editor.current?.focus();
  }, [focusRangeEditor]);
  const revision=JSON.stringify([texts,inputEditable,blocked,disabledByFieldset,pretty]);
  const [previous,setPrevious]=useState(revision);
  if(previous!==revision){setPrevious(revision);setTyped(undefined);setComposing(false);}
  const inputs=useRef<(HTMLInputElement|null)[]>([]);
  const opener=useRef<HTMLElement>(null);
  function focusReference(index:number) {
    if(children==null && !renderSelected){inputs.current[index]?.focus();return;}
    const root=reference;
    if(!root)return;
    const candidate=opener.current;
    if(candidate && root.contains(candidate) && isTabStop(candidate)){candidate.focus();return;}
    Array.from(root.querySelectorAll<HTMLElement>("button,input,select,textarea,a[href],[tabindex],[contenteditable]")).find(isTabStop)?.focus();
  }
  const popupId=useId();
  useImperativeHandle(instanceRef,()=>({
    focus(index=0) {
      if (mode==="direct") focusReference(index);
      else if (range && !blocked && editor.current) {
        const endpoint=index===1 ? 1 : 0;
        requestedEndpoint.current=endpoint;
        setActive(endpoint);
        setFocusRangeEditor(true);
      } else if (!range) editor.current?.requestOpen();
    },
    blur:()=>{
      const root=reference?.getRootNode() as Document|ShadowRoot|undefined;
      const current=root?.activeElement;
      if(current && reference?.contains(current))(current as HTMLElement).blur();
      setOpen(false);
    },
  }));
  function publish(next:typeof model) {
    if(!controlled)setLocal(next);
    if(props.range && (next==null || Array.isArray(next))) {
      props.onChange?.(next,next?.map(v=>parseTimeValue(v,rules)?.toDate()));
    }
    if(!props.range && !Array.isArray(next)) {
      props.onChange?.(next,parseTimeValue(next,rules)?.toDate());
    }
    settings.notify?.("change");
  }
  const clearDirect = useDirectTimeClear<typeof model>({
    value: model,
    canClear: () => mode === "direct" && !!clearable && !empty && canInteract(),
    resolve: () => resolveTimeEmptyValue(emptyValue, undefined),
    apply(next) {
      setTyped(undefined);
      publish(next);
      setOpen(false);
      onClear?.();
      settings.notify?.("clear");
    },
  });
  function commit(next:string|string[],restore:boolean,close=true) {
    if(!canInteract() || (restore && !confirmation.confirm(next)))return;
    if(JSON.stringify(next)!==JSON.stringify(range?texts:texts[0]))publish(next);
    setTyped(undefined);
    if(close) setOpen(false);
    if(restore) focusReference(active);
  }
  function finishText(close=true) {
    if(!typed || composing || !canInteract() || !inputEditable)return;
    const output=getTimeCommitValue(range?typed:typed[0],rules,range);
    setTyped(undefined);
    if(output!==undefined)commit(output,false,close);
  }
  const description=mergeDescription(describedBy,settings.descriptionId);
  const start = range && showNextDay ? toClockValue(values[0], rules) : undefined;
  const end = range && showNextDay ? toClockValue(values[1], rules) : undefined;
  const endHintId = start && end && end < start ? controlId + "-next-day" : undefined;
  const labelId=labelledBy ?? settings.labelId;
  const summary = texts.filter(Boolean).join(separator);
  function readContent() {
    const text=empty?emptyText ?? settings.emptyText ?? "-":summary;
    const content=props.range ? props.renderRead?.({value:Array.isArray(model)?model:model==null?model:undefined,text})
      : props.renderRead?.({value:Array.isArray(model)?undefined:model,text});
    return props.renderRead ? content : text;
  }
  if(pretty) {
    return <div {...fieldAttrs} id={controlId} className={fieldReadClass(resolvedSize, settings.size, config, className)} style={style} aria-label={label} aria-labelledby={labelId} aria-describedby={description}>{readContent()}</div>;
  }
  const common={...panelPresentation(presentation),...rules,disableConfirm,hideDisabledOptions,renderExtra};
  if(mode!=="direct") {
    const empties=emptyValues ?? settings.emptyValues ?? [undefined,null,""];
    const vacant=(v:typeof model)=>empties.includes(v) || (Array.isArray(v) && v.length===0);
    const options={editMode:mode,open:suppliedOpen,defaultOpen,onOpenChange,popupContainer:popupContainer ?? popupProps?.popupContainer,openTriggerTarget,size,
      placeholder:typeof placeholder==="string" ? placeholder : undefined,"aria-label":label,"aria-labelledby":labelId,"aria-describedby":description};
    const shared={editorRef:editor,id:controlId,text:summary, referenceLoading:loading,
      blocked,referenceAriaDisabled:locked ? true : fieldAttrs["aria-disabled"] ?? null,
      copyValue:cloneEditorValue,equal:sameTimeInput,publish,publishShortcut:publish,confirmOncePerSelection:true,
      valid:(v:typeof model)=>vacant(v) || getTimeCommitValue(v,rules,range)!==undefined};
    const timeBase = props.range ? "c-time-range-picker" : "c-time-picker";
    return <div {...fieldAttrs} className={[timeBase, `${timeBase}--${mode}`, "c-field-presentation-host", className].filter(Boolean).join(" ")} style={style}>{props.range ?
      <FieldEditor<TimeRangeModelValue> {...shared} value={Array.isArray(model) ? model : model==null ? model : undefined}
        options={{...options,beforeCommit:props.beforeCommit}}
        onClosed={resetRangeEditor}
        focusTarget={panel => {
          const endpoint=requestedEndpoint.current;
          if (endpoint===null) return null;
          requestedEndpoint.current=null;
          const groups=panel.querySelectorAll<HTMLElement>(".c-timepicker-range-panel");
          const group=groups.length===1 ? groups[0] : groups[endpoint];
          const hours=group?.querySelector('[role="listbox"]');
          return hours?.querySelector<HTMLElement>('[aria-selected="true"]:not([aria-disabled="true"])')
            ?? hours?.querySelector<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? null;
        }}
        clear={clearable ? ()=>resolveTimeEmptyValue(props.emptyValue, Array.isArray(model) ? [] : props.defaultValue) : undefined}
        renderField={(draft, update, pending, _confirm, _select, _readDraft, canInteract) => (
          <HostedTimePanel.Provider value={canInteract}>
            <RangeEndpointContext.Provider value={{index:active,setIndex:setActive}}>
              <TimeRangePicker {...common} rangeGrouping={rangeGrouping} renderActions={props.renderActions}
                value={vacant(draft) ? undefined : draft ?? undefined} disabled={pending} disableConfirm
                onSelect={(next,dates)=>{update(next);props.onSelect?.(next,dates);}}/>
            </RangeEndpointContext.Provider>
          </HostedTimePanel.Provider>
        )}/> :
      <FieldEditor<TimeModelValue> {...shared} value={Array.isArray(model) ? undefined : model}
        options={{...options,beforeCommit:props.beforeCommit}}
        clear={clearable ? ()=>resolveTimeEmptyValue(props.emptyValue, props.defaultValue) : undefined}
        renderField={(draft, update, pending, _confirm, _select, _readDraft, canInteract) => (
          <HostedTimePanel.Provider value={canInteract}>
            <TimePicker {...common} renderActions={props.renderActions}
              value={vacant(draft) ? undefined : draft ?? undefined} disabled={pending} disableConfirm
              onSelect={(next,date)=>{update(next);props.onSelect?.(next,date);}}/>
          </HostedTimePanel.Provider>
        )}/>}</div>;
  }
  const panel=open && <div id={popupId} role="dialog" aria-label={placeholders.join(separator)}>
    <HostedTimePanel.Provider value={canInteract}>
      {props.range ? (
        <RangeEndpointContext.Provider value={{index:active,setIndex:setActive}}>
          <TimeRangePicker {...common} rangeGrouping={rangeGrouping} renderActions={props.renderActions} value={empty?undefined:Array.isArray(model)?model:undefined}
            onSelect={(next, dates) => { confirmation.select(); props.onSelect?.(next, dates); }} onConfirm={v=>commit(v,true)}/>
        </RangeEndpointContext.Provider>
      ) : (
        <TimePicker {...common} renderActions={props.renderActions} value={values[0] ?? undefined}
          onSelect={(next, date) => { confirmation.select(); props.onSelect?.(next, date); }} onConfirm={v=>commit(v,true)}/>
      )}
    </HostedTimePanel.Provider>
  </div>;
  return <InternalTrigger {...popupPresentation(popupProps)} trigger="manual" open={open} disabled={blocked || disabledByFieldset} onOpenChange={setOpen}
    fitPopupHeight=".c-timepicker-container"
    placement={popupProps?.placement ?? "bottom-start"} popupOffset={4} preventFocus closeOnClickReference={false}
    popupClass={["c-time-field-popover",popupProps?.popupClass]} popupContainer={popupContainer ?? popupProps?.popupContainer} content={panel}>
    <div {...attrs} ref={setReference} className={className} style={style} role={range && !groupLabel ? "group" : undefined} aria-label={range?label:undefined} aria-labelledby={range ? labelledBy : undefined}
      data-form-composite={range && settings.hasOuterLabel && !renderSelected ? "" : undefined}
      onFocus={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node)) attrs.onFocus?.(event);}}
      onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node)) attrs.onBlur?.(event);}}
      onClick={event=>{
        if(locked)return;
        attrs.onClick?.(event);
        if(event.defaultPrevented || blocked || (children==null && !isFieldBodyClick(event.target, openTriggerTarget)))return;
        const el=(event.target as Element).closest<HTMLElement>("button,input,select,textarea,a[href],[tabindex],[contenteditable]");
        if(el && event.currentTarget.contains(el)) opener.current=el;
        finishText(false);
        setOpen(true);
      }}>
      {children ?? (
      <FieldDecorator size={resolvedSize} variant={resolvedVariant} status={resolvedStatus} hint={!(settings.hasOuterLabel ?? settings.labelId) && Boolean(hint ?? group?.hint)} disabled={locked || disabledByFieldset} readOnly={readonly}
        filled={!empty} focused={focused} composing={composing} loading={loading} loadingMode={loadingMode} placeholder={placeholders[0]}
        prefix={prefix}
        suffix={<>{suffix}<button type="button" className="c-picker-field__open-trigger" data-field-open-trigger="" aria-expanded={open} aria-haspopup="dialog" onMouseDown={e=>e.preventDefault()} aria-label={placeholders.join(separator)} disabled={blocked}
          onClick={e=>{e.stopPropagation();finishText(false);setOpen(!open);}}>{renderSuffixIcon ? renderSuffixIcon({focus:focused,popupOpen:open}) : <IconClockCircle aria-hidden="true" />}</button><InputFeedback status={settings.feedbackStatus} /></>}
        clearButton={clearable && !blocked && !empty && <FieldClearButton label={t("common.clear")} renderIcon={renderClearIcon}
          onClear={clearDirect}/>}>
        <span className="c-picker-field__controls"
          role={groupLabel ? "group" : undefined} aria-labelledby={groupLabel}>{renderSelected ? renderSelected() : sides.map(i=>{
          return <Fragment key={i}>{i===1 && <span className="c-picker-field__separator" aria-hidden="true">{renderSeparator ? renderSeparator() : separator}</span>}
            {labelEndpoints && <span hidden id={controlId + "-endpoint-" + i}>{t(i ? "fieldPresentation.rangeEnd" : "fieldPresentation.rangeStart")}</span>}
            <input {...native} ref={el=>{inputs.current[i]=el;}} id={i===0?controlId:controlId+"-"+i} autoComplete="off" role="combobox" aria-haspopup="dialog"
              aria-expanded={open} aria-controls={open?popupId:native["aria-controls"]} aria-invalid={resolvedInvalid}
              aria-label={label ?? (range?placeholders[i]:undefined)} aria-labelledby={labelEndpoints ? groupLabel + " " + controlId + "-endpoint-" + i : labelledBy ?? (range ? undefined : labelId)}
              aria-describedby={mergeDescription(description, i === 1 ? endHintId : undefined)} className="c-picker-field__input"
              readOnly={readonly || !inputEditable} disabled={locked} value={typed?.[i] ?? texts[i]} placeholder={placeholders[i]}
              onFocus={()=>{
                if (!blocked) setActive(i);
                setFocused(true);
                if (!focused) settings.notify?.("focus");
              }}
              onClick={()=>{ if (!blocked) setActive(i); }}
              onBlur={e=>{if(inputs.current.some(el=>el && el===e.relatedTarget))return;finishText();setTyped(undefined);setComposing(false);setFocused(false);settings.notify?.("blur");}}
              onCompositionStart={e=>{if (canInteract() && inputEditable) setComposing(true);native?.onCompositionStart?.(e);}}
              onCompositionEnd={e=>{
                setComposing(false);
                if (canInteract() && inputEditable && focused) {const next=[...(typed ?? texts)];next[i]=e.currentTarget.value;setTyped(next);}
                native?.onCompositionEnd?.(e);
              }}
              onChange={e=>{if(canInteract() && inputEditable){const next=[...(typed ?? texts)];next[i]=e.target.value;setTyped(next);}}}
              onKeyDown={e=>{native?.onKeyDown?.(e);
                if (composing || e.nativeEvent.isComposing || e.keyCode===229) {
                  if (e.key==="Escape") e.stopPropagation();
                  return;
                }
                if (!canInteract() || e.defaultPrevented) return;
                if(e.key==="Escape") {
                  if (!open && !typed) return;
                  e.preventDefault();
                  e.stopPropagation();
                  setTyped(undefined);
                  setOpen(false);
                }
                else if(e.key==="Enter" && typed){e.preventDefault();finishText();}
                else if(e.key==="ArrowDown" || (e.key==="Enter" && openTriggerTarget==="field")){e.preventDefault();setActive(i);setOpen(true);}
              }}/>
            {i === 1 && endHintId && <span id={endHintId} className="c-picker-field__separator">{t("datePicker.nextDay")}</span>}
          </Fragment>;
        })}</span>
      </FieldDecorator>)}
    </div>
  </InternalTrigger>;
}
const TimeField = forwardRef<TimeInstance, TimeProps>((props, ref) =>
  <Field {...props} range={false} instanceRef={ref}/>);
const RangeField = forwardRef<TimeInstance, TimeRangeProps>((props, ref) =>
  <Field {...props} range instanceRef={ref}/>);
export const Time = Object.assign(withPropsDefaults<TimeProps, TimeInstance>(TimeField, timeProps), { Picker: TimePicker });
export const TimeRange = Object.assign(withPropsDefaults<TimeRangeProps, TimeInstance>(RangeField, timeRangeProps), { Picker: TimeRangePicker });
