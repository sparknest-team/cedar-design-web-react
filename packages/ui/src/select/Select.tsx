"use client";
import { invalidMultipleEmpty } from "./selection";
import { isDevelopment } from "../_utils/development";
import { useControlledWarning } from "../_utils/use-controlled-warning";
import { selectProps } from "./props";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useContext, useEffect, useImperativeHandle, useRef, useState, type ReactNode } from "react";
import { DirectSelect, SelectControl, type DirectSelectProps, type SelectInstance } from "./DirectSelect";
import { Option, Optgroup, useOptionCatalog } from "./declarative";
import { FormFieldContext, useFieldEmptyValues, useFormField, mergeDescription } from "../form/context";
import { FieldEditor, type EditorOptions, type FieldEditorHandle } from "../_components/FieldEditor";
import { fieldReadClass } from "../_components/field-edit-mode";
import { useConfig } from "../config-provider/context";
import { optionKey, type OptionInfo, type SelectValue } from "./options";
import { useSelectSource } from "./useSelectSource";
import { useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { SelectOwnerContext, useSelectionOptions, type CommittedOptionCache } from "./useSelectionOptions";

export interface SelectProps extends DirectSelectProps, EditorOptions<SelectValue> {
  needConfirm?:boolean;
  readPretty?:boolean;
  emptyText?:string;
  renderRead?:(scope:{value:SelectValue;text:string})=>ReactNode;
}
const DeferredSelect = forwardRef<SelectInstance, SelectProps & {id:string; committedOptions:CommittedOptionCache; referenceText?:string}>(function DeferredSelect(props, ref) {
  const config = useConfig();
  const value = props.value;
  const [localOpen,setLocalOpen]=useState(!!props.defaultOpen);
  const open=props.open ?? localOpen;
  const [reference, setReference] = useState<HTMLElement | null>(null);
  const disabledByFieldset = useFieldsetDisabled(reference);
  const source = useSelectSource({...props, reference, disabledByFieldset,
    open: open && !disabledByFieldset, disabled: props.disabled || disabledByFieldset || !reference});
  const base=useOptionCatalog(props.children, source.options, props.fieldNames);
  const draftRecords=useRef<ReadonlyMap<string,OptionInfo>>(new Map());
  const [submitted,setSubmitted]=useState<ReadonlyMap<string,OptionInfo>>();
  const {text,remembered}=useSelectionOptions(base,value,"",props,submitted,props.committedOptions);
  const menu=useRef<HTMLDivElement>(null);
  const editor=useRef<FieldEditorHandle>(null);
  const control=useRef<React.ComponentRef<typeof DirectSelect>>(null);
  const confirm=props.needConfirm ?? !!props.multiple;
  const inlineSelection = !!props.multiple && !props.renderTrigger;
  useImperativeHandle(ref,()=>({focus:()=>{if (open) control.current?.focus();else editor.current?.focusReference?.();},
    blur:()=>editor.current?.blur(),refresh:source.refresh}));
  function publish(next:SelectValue,original:Event) {
    setSubmitted(draftRecords.current);
    props.onChange?.(next,original);
  }
  if (props.readPretty) return <div className={["c-select", "c-select--read-pretty", "c-field-presentation-host", props.className].filter(Boolean).join(" ")} style={props.style}><div id={props.id} role="group" className={fieldReadClass(props.size, undefined, config)} aria-label={props["aria-label"]} aria-labelledby={props["aria-labelledby"]}
    aria-describedby={props["aria-describedby"]}>{props.renderRead ? props.renderRead({value,text}) : text || (props.emptyText ?? "-")}</div></div>;
  return <div className={["c-select", `c-select--${props.editMode ?? "click"}`, "c-field-presentation-host", props.className].filter(Boolean).join(" ")} style={props.style}><FieldEditor editorRef={editor} referenceRef={setReference} id={props.id} text={props.referenceText ?? text} value={value}
    focusTarget={inlineSelection ? panel => panel.querySelector(".c-selected-options__options input, .c-selected-options__options [tabindex='0']") : undefined}
    ownsPopupEvent={e=>e.type==="pointerdown" && !!menu.current && e.composedPath().includes(menu.current)}
    blocked={!!(props.readOnly || props.disabled)} referenceAriaDisabled={props.disabled ? true : props["aria-disabled"] ?? null}
    valid={()=>!props.loading && !source.loading}
    options={{...props,open,onOpenChange:next=>{setLocalOpen(next);props.onOpenChange?.(next);}}}
    publish={(next,e)=>publish(next,e.nativeEvent)}
    publishSelection={confirm ? undefined : (next, event) => publish(next, event ?? new Event("change"))}
    renderField={(draft,update,pending,_confirm,_select,readDraft)=><SelectControl {...props} ref={control} ownerSource={source} inlineSelection={inlineSelection} editorOpen={open && !props.disabled && !props.readOnly} escapeToEditor={!confirm} value={draft} readSelection={readDraft}
      disabled={pending || props.disabled} open={confirm ? undefined : true} defaultOpen
      menuRef={menu} rememberedOptions={remembered} onDraftOptions={(next,records)=>{
        const retained=new Map<string,OptionInfo>();
        for (const item of Array.isArray(next) ? next : next==null ? [] : [next]) {
          const key=optionKey(item,base.valueField);
          const info=records.get(key);
          if (info) retained.set(key,info);
        }
        draftRecords.current=retained;
      }} committedOptions={undefined} onOpenChange={undefined}
      onChange={update} onChooseCurrent={event=>{if (!confirm) update(readDraft(), event);}}/>}
  /></div>;
});

const SelectField = forwardRef<SelectInstance, SelectProps>(function SelectField(props, ref) {
  const owner = useContext(SelectOwnerContext);
  const active = useRef<SelectInstance>(null);
  useImperativeHandle(ref, () => ({
    focus: () => active.current?.focus(),
    blur: () => active.current?.blur(),
    refresh: async () => active.current?.refresh(),
  }), []);
  const {settings,controlId}=useFormField(props.id);
  useFieldEmptyValues(settings, props.emptyValues);
  const { maxTagCount, searchDelay, limit, multiple, emptyValue } = props;
  const emptyValues = props.emptyValues ?? settings.emptyValues;
  useEffect(() => {
    if (!isDevelopment) return;
    const values = { maxTagCount, searchDelay, limit };
    for (const name of ["maxTagCount", "searchDelay", "limit"] as const) {
      const value = values[name];
      if (value !== undefined && !selectProps[name].validator(value)) {
        console.warn(`[Select] Invalid ${name}: ${value}`);
      }
    }
    if (multiple && typeof emptyValue !== "function" && invalidMultipleEmpty(emptyValue, emptyValues)) {
      console.warn("[Select] multiple emptyValue must be an array or a recognized empty value; invalid scalars fall back to [].");
    }
  }, [maxTagCount, searchDelay, limit, multiple, emptyValue, emptyValues]);
  const editMode=props.editMode ?? settings.editMode ?? "direct";
  const [localValue, setLocalValue] = useState<SelectValue>(() =>
    props.defaultValue !== undefined ? props.defaultValue : props.multiple ? [] : "");
  const [records, store] = useState<ReadonlyMap<string,OptionInfo>>(() => new Map());
  const committedOptions = {records, store};
  const controlled = props.value !== undefined;
  const value = controlled ? props.value : localValue;
  const disabled = props.disabled ?? settings.disabled;
  const readOnly = props.readOnly ?? settings.readOnly;
  const readPretty = props.readPretty ?? settings.readPretty;
  useControlledWarning("Select", controlled, Boolean(props.onChange), {
    disabled,
    readOnly,
    readPretty,
  });
  const merged={...props,value,id:controlId,editMode,size:props.size ?? settings.size,status:props.status,readPretty,
    emptyText:props.emptyText ?? settings.emptyText,disabled,
    readOnly,emptyValues,
    "aria-labelledby":props["aria-labelledby"] ?? settings.labelId,"aria-describedby":mergeDescription(props["aria-describedby"],settings.descriptionId),
    onClear:(event:Event)=>{if (editMode==="direct") settings.notify?.("clear");props.onClear?.(event);},
    onFocus:(event:React.FocusEvent<HTMLInputElement>)=>{props.onFocus?.(event);settings.notify?.("focus");},
    onBlur:(event:React.FocusEvent<HTMLInputElement>)=>{props.onBlur?.(event);if (editMode==="direct") settings.notify?.("blur");},
    onChange:(value:SelectValue,event:Event)=>{
      if (!controlled) setLocalValue(value);
      props.onChange?.(value,event);
      settings.notify?.("change");
    }};
  return <SelectOwnerContext.Provider value={undefined}><FormFieldContext.Provider value={{...settings,notify:undefined,register:undefined,registerEmptyValues:undefined}}>
    {merged.readPretty || (merged.editMode ?? "direct")!=="direct" ? <DeferredSelect {...merged} referenceText={owner?.referenceText} committedOptions={committedOptions} ref={active}/> : <SelectControl {...merged} selectionIsLocal={!controlled} readSelection={owner?.readSelection} committedOptions={committedOptions} ref={active}/>}
  </FormFieldContext.Provider></SelectOwnerContext.Provider>;
});

export const Select = Object.assign(withPropsDefaults<SelectProps, SelectInstance>(SelectField, selectProps),{Option,OptGroup:Optgroup});
