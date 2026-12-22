"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useId, useImperativeHandle, useRef, useState, type HTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { FieldEditor, type EditorOptions } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { useConfig } from "../config-provider/context";
import { useOptionSource, type OptionsLoader } from "../_utils/use-option-source";
import { FormFieldContext, mergeDescription, useFieldEmptyValues, useFormField } from "../form/context";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { transferProps } from "./props";
import { DirectTransfer } from "./DirectTransfer";
import type {TransferTargetAction,TransferTargetOperation,TransferFilter,TransferItem,TransferSide,TransferTargetItem,TransferValue} from "./types";
interface PanelScope {data:TransferItem[]; selectedKeys:TransferValue[]; onSelect(keys:TransferValue[]):void}
interface HeaderScope {
  countTotal:number;countSelected:number;searchValue:string;checked:boolean;indeterminate:boolean;
  onSelectAllChange(checked:boolean):void;onClear():void;
}
export interface TransferControlProps extends Omit<HTMLAttributes<HTMLDivElement>,"onChange"|"defaultValue"|"title"|"children"> {
  data?:readonly TransferItem[]|OptionsLoader<TransferItem>;
  value?:TransferTargetItem[]|null;
  defaultValue?:TransferTargetItem[];
  disabled?:boolean;
  readOnly?:boolean;
  showSearch?:boolean;
  sourceFilterable?:boolean;
  targetFilterable?:boolean;
  showSelected?:boolean;
  showSelectAll?:boolean;
  sourceTitle?:string;
  targetTitle?:string;
  title?:readonly string[];
  clearText?:string;
  virtualScroll?:boolean;
  targetDraggable?:boolean;
  targetOperation?:TransferTargetOperation;
  targetActions?:readonly TransferTargetAction[];
  onTargetAction?:(key:string,item:TransferItem)=>void;
  onRename?:(value:TransferValue,label:string)=>void;
  filter?:TransferFilter;
  sourceFilterPlaceholder?:string;
  targetFilterPlaceholder?:string;
  sourceSearchProps?:InputHTMLAttributes<HTMLInputElement>;
  targetSearchProps?:InputHTMLAttributes<HTMLInputElement>;
  renderSource?:(scope:PanelScope)=>ReactNode;
  renderTarget?:(scope:PanelScope)=>ReactNode;
  renderSourceTitle?:(scope:HeaderScope)=>ReactNode;
  renderTargetTitle?:(scope:HeaderScope)=>ReactNode;
  renderItem?:(scope:{value:TransferValue;label:string;item:TransferItem})=>ReactNode;
  onChange?:(value:TransferTargetItem[]|null)=>void;
  onSearch?:(query:string,type:TransferSide)=>void;
  onLoadError?:(error:unknown)=>void;
}

type TransferModel = TransferTargetItem[] | null;
export interface TransferProps extends TransferControlProps, EditorOptions<TransferModel> {
  onValueChange?: (value: TransferModel) => void;
  readPretty?: boolean;
  renderRead?: (value: TransferModel, text: string) => ReactNode;
  emptyValues?: readonly unknown[];
  emptyText?: string;
  clearable?: boolean;
  emptyValue?: TransferModel | (() => TransferModel);
}

function copy(value: TransferModel): TransferModel {
  return value?.map(item => ({ ...item })) ?? null;
}

function equal(left: TransferModel, right: TransferModel) {
  return left === right || !!left && !!right && left.length === right.length &&
    left.every((item, index) => {
      const other = right[index]!;
      return item.value === other.value && item.label === other.label && item.fixed === other.fixed;
    });
}

export interface TransferInstance {
  refresh(): Promise<void>;
}

const TransferControl = forwardRef<TransferInstance, TransferProps>(function TransferControl(props, ref) {
  const { value, defaultValue, onChange, onValueChange, readPretty, renderRead, emptyValues, emptyText,
    clearable, emptyValue, editMode, open, defaultOpen, onOpenChange, popupContainer,
    beforeCommit, placeholder, openTriggerTarget, data, onLoadError, ...control } = props;
  const popupClass = "c-transfer-editor-" + useId();
  const config = useConfig();
  const { settings, controlId } = useFormField(control.id);
  useFieldEmptyValues(settings, emptyValues);
  const [local, setLocal] = useState<TransferModel>(() => copy(defaultValue ?? []));
  const localTarget = useRef(local);
  const targetRevision = useRef(0);
  const controlled = Object.hasOwn(props, "value");
  const current = controlled ? value ?? null : local;
  const readTarget = () => controlled ? value ?? null : localTarget.current;
  const mode = editMode ?? settings.editMode ?? "direct";
  const reading = readPretty ?? settings.readPretty;
  const source = useOptionSource(data, !!(reading || (control.disabled ?? settings.disabled)), onLoadError);
  const refreshSource = useRef(source.refresh);
  useLayoutEffect(() => { refreshSource.current = source.refresh; }, [source.refresh]);
  useImperativeHandle(ref, () => ({ refresh: () => refreshSource.current() }), []);
  const label = control["aria-label"];
  const labelledBy = control["aria-labelledby"] ?? (label || control.role === "presentation" || control.role === "none" ? undefined : settings.labelId);
  const describedBy = mergeDescription(control["aria-describedby"], settings.descriptionId);
  const isEmpty = !current?.length || (emptyValues ?? settings.emptyValues)?.includes(current);
  const text = isEmpty ? emptyText ?? settings.emptyText ?? "-" : current.map(item => item.label ?? item.value).join(", ");
  function publish(next: TransferModel) {
    const revision = ++targetRevision.current;
    if (!controlled) {
      const accepted = copy(next);
      localTarget.current = accepted;
      setLocal(accepted);
    }
    onValueChange?.(next);
    if (revision !== targetRevision.current) return;
    onChange?.(next);
    if (revision === targetRevision.current) settings.notify?.("change");
  }
  if (reading) {
    return <div id={controlId} className={fieldReadClass(undefined, settings.size, config, control.className)}
      style={control.style} aria-label={label} aria-labelledby={labelledBy} aria-describedby={describedBy}>
      {renderRead ? renderRead(current, text) : text}
    </div>;
  }
  function renderControl(draft: TransferModel, update: (next: TransferModel) => void, pending: boolean, readDraft: () => TransferModel) {
    return <FormFieldContext.Provider value={{ ...settings, register: undefined, registerEmptyValues: undefined, notify: undefined }}>
      <DirectTransfer {...control} source={source} ownedPopupClass={mode === "direct" ? undefined : popupClass} id={mode === "direct" ? controlId : undefined} value={draft} onChange={update}
        readTarget={readDraft}
        disabled={pending || (control.disabled ?? settings.disabled)}/>
    </FormFieldContext.Provider>;
  }
  if (mode === "direct") return renderControl(current, publish, false, readTarget);
  function clear() {
    return copy(typeof emptyValue === "function" ? emptyValue() : emptyValue === undefined ? [] : emptyValue);
  }
  return <div className={["c-transfer", `c-transfer--${mode}`, "c-field-presentation-host", control.className].filter(Boolean).join(" ")} style={control.style}><FieldEditor value={current} id={controlId} text={text} copyValue={copy} equal={equal}
    options={{ editMode: mode, open, defaultOpen, onOpenChange, popupContainer, beforeCommit, placeholder, openTriggerTarget,
      "aria-label": label, "aria-labelledby": labelledBy, "aria-describedby": describedBy }}
    blocked={!!((control.disabled ?? settings.disabled) || (control.readOnly ?? settings.readOnly))}
    ownsPopupEvent={event => event.composedPath().some(node => (node as Element).classList?.contains(popupClass))}
    clear={clearable ? clear : undefined} publish={publish} publishShortcut={publish} renderField={(draft, update, pending, _confirm, _select, readDraft) => renderControl(draft, update, pending, readDraft)}/></div>;
});
export const Transfer = withPropsDefaults<TransferProps, TransferInstance>(TransferControl, transferProps);
