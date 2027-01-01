"use client";
import { IconSearch } from "@cedar-design/icons-react/icon-search";
import { useSearchSubmission } from "./useSearchSubmission";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useControlledWarning } from "../_utils/use-controlled-warning";
import { searchProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useContext, useId, useImperativeHandle, useRef, useState, type MouseEvent } from "react";
import { Button } from "../button";
import { Input } from "../input";
import { InputInteractionContext, useInputGroup } from "../input/context";
import { useI18n } from "../locale/runtime";
import { searchDefault } from "../locale/defaults/search";
import { Icon } from "../icon";
import { DirectSelect } from "../select/DirectSelect";
import { Loading } from "../loading";
import { Menu } from "../menu";
import { FormFieldContext } from "../form/context";

import type { SearchExpose, SearchProps } from "./props";

const SearchComponent = forwardRef<SearchExpose,SearchProps>(function Search({
  fields=[],modelField,defaultField,model,value,defaultValue="",recentSearches=[],maxSearchHistoryCount=5,
  onModelFieldChange,onModelChange,onInput,onChange,onSearch,onCancel,onClear,
  searchButton,searchIcon="search",showAction,actionType="cancel",buttonText,actionText,buttonProps,selectStyle,label,renderLabel,renderAction,renderButtonIcon,renderButtonContent,
  shape="default",background,inputBackground,className,style,renderRead,suffix,onFocus,onPressEnter,...props
},ref) {
  const {t}=useI18n(searchDefault);
  const form=useContext(FormFieldContext);
  const merged=useInputGroup(props);
  const direct=(props.editMode ?? form.editMode ?? "direct")==="direct";
  const reading=props.readPretty ?? form.readPretty;
  const blocked=!!(merged.disabled || merged.readOnly || props.loading || reading);
  useControlledWarning("Search", value!==undefined && model===undefined, Boolean(onChange), {
    disabled: merged.disabled,
    readOnly: merged.readOnly,
    readPretty: reading,
  });
  const input=useRef<HTMLInputElement>(null);
  const cancelling=useRef(false);
  const generated=useId();
  const id=props.id ?? generated;
  const [local,setLocal]=useState<string|null>(defaultValue);
  const [field,setField]=useState(defaultField ?? fields[0]?.value);
  const choices=JSON.stringify(fields.map(item=>item.value));
  const [previous,setPrevious]=useState(choices);
  if (choices!==previous) {
    setPrevious(choices);
    if (modelField===undefined && !fields.some(item=>item.value===field))
      setField(fields.find(item=>item.value===defaultField)?.value ?? fields[0]?.value);
  }
  const latestField=useRef(field);
  useLayoutEffect(()=>{latestField.current=field;},[field]);
  const currentField=modelField ?? field;
  const current=value!==undefined ? value : model && currentField!==undefined ? String(model[currentField] ?? "") : local;
  const [history, setHistory] = useState<object | null>(null);
  const historySession = useRef(history);
  useLayoutEffect(() => { historySession.current = history; }, [history]);
  function replaceHistory(next: object | null) {
    historySession.current = next;
    setHistory(next);
  }
  const allowHistory=direct && !blocked && recentSearches.length>0;
  const [historyCount, setHistoryCount] = useState(recentSearches.length);
  if (historyCount !== recentSearches.length) setHistoryCount(recentSearches.length);
  if (history && (!allowHistory || historyCount !== recentSearches.length)) setHistory(null);

  const { submit, cancelPending } = useSearchSubmission(blocked ? undefined : event => {
    const words = [current ?? "", ...recentSearches].map(word => word.trim()).filter(Boolean);
    const limit = Number.isFinite(maxSearchHistoryCount) ? Math.max(0, Math.floor(maxSearchHistoryCount)) : 0;
    onSearch?.({modelField: currentField, modelValue: current, model, recentSearches: [...new Set(words)].slice(0, limit)}, event);
  });
  const active = useRef(false);
  useLayoutEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
      historySession.current = null;
      setHistory(null);
    };
  }, []);
  useImperativeHandle(ref,()=>({focus:()=>input.current?.focus(),blur:()=>input.current?.blur()}),[]);
  function update(next:string|null,event?:Event,key=modelField ?? latestField.current) {
    setLocal(next);
    onChange?.(next,event);
    if (model && fields.length) {
      const proposal={...model};
      for (const item of fields) proposal[item.value]=undefined;
      if (key!==undefined) proposal[key]=next;
      onModelChange?.(proposal);
    }
  }
  function openHistory() {
    if (active.current && allowHistory && !historySession.current) replaceHistory({});
  }
  function search(event:Event) {
    if (!active.current || blocked) return;
    replaceHistory(null);
    submit(event);
  }
  function notifyButton(handler: "onMouseDown" | "onClick", event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) {
    if (buttonProps?.component === "a") buttonProps[handler]?.(event as MouseEvent<HTMLAnchorElement>);
    else buttonProps?.[handler]?.(event as MouseEvent<HTMLButtonElement>);
  }
  const searchLabel=buttonText || t("search.search");
  const glyph=searchIcon==="search" ? <IconSearch /> : <Icon name={searchIcon}/>;
  const icon=<button type="button" className="c-search__icon-button" aria-label={searchLabel} disabled={blocked}
    onClick={event=>search(event.nativeEvent)}>{props.loading && props.loadingMode!=="line" ? <Loading size="sm"/> : glyph}</button>;
  const editor=<Input {...props} ref={input} id={id} value={current} readPretty={reading}
    style={{background:inputBackground}} variant={props.variant ?? "outline"} enterKeyHint={props.enterKeyHint ?? "search"}
    ariaLabel={props.ariaLabel ?? props["aria-label"] ?? label}
    aria-busy={props.loading || props["aria-busy"]} loading={props.loading && props.loadingMode==="line"}
    placeholder={fields.find(item=>item.value===currentField)?.placeholder ?? props.placeholder}
    renderRead={renderRead ? val=>renderRead({value:val,text:val ?? ""}) : undefined}
    suffix={<>{!searchButton && direct && icon}{suffix}</>}
    onChange={(updateValue,event) => update(updateValue,event.nativeEvent)} onCommit={(next,event)=>{props.onCommit?.(next,event);}}
    onFocus={event=>{openHistory();onFocus?.(event);}}
    onClear={event=>{onClear?.(event.nativeEvent);openHistory();}}
    onPressEnter={event=>{onPressEnter?.(event);if (direct && !event.defaultPrevented) search(event.nativeEvent);}}/>;
  if (reading) return editor;
  const actionSearch=!!searchButton || actionType==="search";
  return <div className={["c-search",shape!=="default" && "c-search--shape-"+shape,className].filter(Boolean).join(" ")} style={{background,...style}} aria-busy={props.loading || undefined}>
    {!fields.length && (label || renderLabel) && <label className="c-search__label" htmlFor={id}>{renderLabel ? renderLabel() : label}</label>}
    {!!fields.length && <FormFieldContext.Provider value={{}}>
      <DirectSelect clearable={false} className="c-search__select" aria-label={label ?? t("search.search")} value={currentField}
        style={selectStyle} disabled={blocked} options={fields.map(({value,label})=>({value,label}))}
        onChange={(next,event)=>{
          if (typeof next!=="string") return;
          if (historySession.current) replaceHistory({});
          latestField.current=next;setField(next);onModelFieldChange?.(next);update("",event,next);
          form.notify?.("change");input.current?.focus();
        }}/>
    </FormFieldContext.Provider>}
    <Menu trigger="focus" placement="bottom-start" autoFitPopupWidth open={!!history && allowHistory}
      onOpenChange={next=>next ? openHistory() : replaceHistory(null)} options={recentSearches.map(word=>({value:word,label:word}))}
      onSelect={(word,_option,event)=>{
        if (blocked || !history || historySession.current !== history) return;
        replaceHistory(null);
        const next=String(word);update(next,event.nativeEvent);form.notify?.("change");search(event.nativeEvent);
      }}><div className="c-search__input"><InputInteractionContext.Provider value={{
        shouldCommitOnBlur:target=>target!==input.current || !cancelling.current,
        onProcessedInput:(target,text,event)=>{
          if (target!==input.current) return;
          onInput?.(text,event);openHistory();
        },
      }}>{editor}</InputInteractionContext.Provider></div></Menu>
    {!searchButton && !direct && icon}
    {(searchButton || showAction) && <Button status={searchButton ? "primary" : undefined} variant={searchButton ? undefined : "text"}
      icon={searchButton ? renderButtonIcon ? renderButtonIcon() : !buttonText ? glyph : undefined : undefined} {...buttonProps}
      className={[searchButton ? "c-search__btn" : "c-search__action",buttonProps?.className].filter(Boolean).join(" ")}
      aria-label={buttonProps?.["aria-label"] ?? (searchButton ? searchLabel : actionText || t(actionSearch ? "search.search" : "search.cancel"))}
      onMouseDown={(event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>)=>{
        notifyButton("onMouseDown", event);
        if (!actionSearch && input.current===event.currentTarget.ownerDocument.activeElement) event.preventDefault();
      }}
      loading={actionSearch && !!props.loading && props.loadingMode!=="line"} size={merged.size} disabled={blocked} onClick={(event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>)=>{
        notifyButton("onClick", event);
        if (event.defaultPrevented || blocked) return;
        if (actionSearch) search(event.nativeEvent);
        else {
          replaceHistory(null);
          cancelPending();
          update("",event.nativeEvent);
          onCancel?.(event.nativeEvent);
          form.notify?.("change");
          cancelling.current=true;
          try {input.current?.blur();} finally {cancelling.current=false;}
        }
      }}>{searchButton ? renderButtonContent ? renderButtonContent() : buttonText : renderAction ? renderAction() : actionText ?? t(actionSearch ? "search.search" : "search.cancel")}</Button>}
  </div>;
});

export const Search = withPropsDefaults<SearchProps, SearchExpose>(
  SearchComponent, searchProps,
);
