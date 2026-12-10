"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState, type RefObject } from "react";
import { Input } from "../input";
import { useI18n } from "../locale";
import { Tooltip, type TooltipProps } from "../tooltip";

export interface EditProps {
  editable?: boolean;
  editing?: boolean;
  defaultEditing?: boolean;
  editText?: string;
  editTooltipProps?: Omit<TooltipProps,"children">;
  onEditingChange?: (editing:boolean) => void;
  onEditTextChange?: (text:string) => void;
  onEditStart?: () => void;
  onEditEnd?: () => void;
  onChange?: (text:string) => void;
}
interface OperationProps extends EditProps {
  source: RefObject<HTMLSpanElement | null>;
  active: boolean;
  disabled?: boolean;
  label?: string;
  labelledBy?: string;
  describedBy?: string;
  request: (editing:boolean) => void;
}
export function EditOperation({source,active,disabled,editText,editTooltipProps,label,labelledBy,describedBy,
  request,onEditStart,onEditEnd,onChange,onEditTextChange}:OperationProps) {
  const {t} = useI18n();
  const input = useRef<HTMLInputElement>(null);
  const edit = useRef<HTMLButtonElement>(null);
  const [sourceText,setSourceText] = useState("");
  const cancelRestore = useRef<()=>void>(()=>{});
  const ending = useRef<object | null>(null);
  const pendingCaret = useRef(false);
  useLayoutEffect(()=>{
    pendingCaret.current = active;
    if (!active) return;
    ending.current = null;
    cancelRestore.current();
    const field = input.current;
    field?.focus();
    if (field) field.setSelectionRange(field.value.length,field.value.length);
  },[active]);
  useLayoutEffect(()=>{
    const element = source.current;
    if (!active || editText !== undefined || !element) return;
    const read = ()=>setSourceText(element.innerText ?? element.textContent ?? "");
    read();
    const Observer = element.ownerDocument.defaultView?.MutationObserver;
    const observer = Observer && new Observer(read);
    observer?.observe(element,{subtree:true,childList:true,characterData:true});
    return ()=>observer?.disconnect();
  },[active,editText,source]);
  useLayoutEffect(()=>{
    const field = input.current;
    if (!field || !pendingCaret.current) return;
    const initial = editText ?? source.current?.innerText ?? source.current?.textContent ?? "";
    if (field.value === initial) {
      field.setSelectionRange(initial.length,initial.length);
      pendingCaret.current = false;
    }
  },[active,editText,source,sourceText]);
  useLayoutEffect(()=>()=>cancelRestore.current(),[]);
  function end(enter:boolean) {
    if (ending.current) return;
    const endRequest = {};
    ending.current = endRequest;
    queueMicrotask(() => {
      if (ending.current === endRequest) ending.current = null;
    });
    cancelRestore.current();
    const field = input.current, doc = field?.ownerDocument;
    const root = field?.getRootNode() as Document | ShadowRoot | undefined;
    if (enter && doc && root && root.activeElement === field) {
      let timer:ReturnType<typeof setTimeout> | undefined;
      let cancelled = false;
      function cancel() {
        cancelled = true;
        doc?.removeEventListener("keyup", onKeyUp, true);
        clearTimeout(timer);
      }
      const onKeyUp = (event:KeyboardEvent)=>{
        if (cancelled || event.key !== "Enter") return;
        doc.removeEventListener("keyup",onKeyUp,true);
        timer = setTimeout(()=>{
          if (cancelled) return;
          cancel();
          const active = doc.activeElement;
          const focusedHost = "host" in root && root.activeElement === null &&
            (root.host.getRootNode() as Document | ShadowRoot).activeElement === root.host;
          if (active === doc.body || active === doc.documentElement || root.activeElement === field || focusedHost) {
            edit.current?.focus();
          }
        },0);
      };
      doc.addEventListener("keyup",onKeyUp,true);
      cancelRestore.current = cancel;
    }
    request(false);
    onEditEnd?.();
  }
  const name = t("typography.edit");
  if (active) return <span className="c-typography-edit-content">
    <Input ref={input} disabled={disabled} editMode="direct" readPretty={false}
      aria-label={label ?? (labelledBy ? undefined : name)} aria-labelledby={labelledBy} aria-describedby={describedBy}
      value={editText ?? sourceText} onChange={value=>{
        const next = value ?? "";
        if (!disabled && next !== (editText ?? sourceText)) {onEditTextChange?.(next);onChange?.(next);}
      }} onBlur={()=>end(false)} onPressEnter={()=>end(true)}/>
  </span>;
  return <Tooltip content={name} {...editTooltipProps}>
    <button ref={edit} type="button" className="c-typography-operation-edit" disabled={disabled} aria-label={name}
      onClick={event=>{event.stopPropagation();cancelRestore.current();request(true);onEditStart?.();}}>
      <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="m4 15-1 6 6-1L21 8l-5-5Z M13 6l5 5"/>
      </svg>
    </button>
  </Tooltip>;
}
