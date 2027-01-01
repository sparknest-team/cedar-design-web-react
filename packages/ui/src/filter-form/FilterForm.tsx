"use client";
import { IconDownCircle, IconUpCircle } from "@cedar-design/icons-react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {forwardRef,useRef,useState,useImperativeHandle,type ComponentType,type ReactNode,type Ref} from "react";
import {cloneDeep,isEqual} from "lodash-es";
import {Form,FormItem,type FormInstance,type FormItemProps,type FormProps} from "../form";
import { Link } from "../link";
import {fieldValue,withClonedFieldValue} from "../form/field-path";
import {Grid,GridItem,type GridItemProps,type GridProps} from "../grid";
import {resolveGridValue,resolveGridCols} from "../grid/validation";
import {useViewportWidth} from "../row/viewport";
import { useI18n } from "../locale/runtime";
import { filterFormDefault } from "../locale/defaults/filter-form";

type Model=Record<string,unknown>;
type Control=ComponentType<any>;
export interface FilterFormFieldRegistration {component:Control;defaultProps?:Record<string,unknown>}
export type FilterFormFieldMap=Record<string,Control|FilterFormFieldRegistration>;
export interface FilterFormField {
  field:string;
  component:string|Control;
  label?:ReactNode;
  visible?:boolean;
  autoEmitChange?:boolean;
  props?:Record<string,unknown>;
  gridItemProps?:GridItemProps;
  formItemProps?:FormItemProps;
}
export interface FilterFormInstance {readonly formRef:FormInstance|null}
export interface FilterFormProps extends Omit<FormProps,"onChange"|"defaultValue"|"model"|"children"|"onModelChange"> {
  ref?:Ref<FilterFormInstance>;
  value?:Model;
  defaultValue?:Model;
  fields?:FilterFormField[];
  fieldMap?:FilterFormFieldMap;
  onChange?:(model:Model,field:string)=>void;
  collapsed?:boolean;
  defaultCollapsed?:boolean;
  onCollapsedChange?:(collapsed:boolean)=>void;
  collapsible?:boolean;
  cols?:GridProps["cols"];
  gridProps?:GridProps;
  changeDebounce?:number;
  actions?:ReactNode;
}
const columns={xs:1,sm:2,md:3,lg:3,xl:4,xxl:5};
export const filterFormProps={value:Object,defaultValue:{type:Object,default:()=>({})},fields:{type:Array,default:()=>[]},
  fieldMap:{type:Object,default:()=>({})},rules:Object,collapsed:{type:Boolean,default:undefined},defaultCollapsed:{type:Boolean,default:true},
  collapsible:{type:Boolean,default:true},cols:{type:[Number,Object],default:()=>({...columns})},gridProps:Object,
  changeDebounce:{type:Number,default:500}} as const;
const clone=(value:Model):Model=>cloneDeep(value);
type Pending={value:Model;field:string;timer?:ReturnType<typeof setTimeout>};

const FilterFormControl = forwardRef<FilterFormInstance, FilterFormProps>(function FilterForm({value,defaultValue={},fields=[],fieldMap={},onChange,collapsed,defaultCollapsed=true,
  onCollapsedChange,collapsible=true,cols=columns,gridProps,changeDebounce=500,actions,className,...formProps}, ref){
  const {t}=useI18n(filterFormDefault);
  const form=useRef<FormInstance>(null),actionNode=useRef<HTMLDivElement>(null);
  useImperativeHandle(ref,()=>({get formRef(){return form.current;}}),[]);
  const [external,setExternal]=useState(() => ({source:value, snapshot:value === undefined ? undefined : clone(value)}));
  const [local,setLocal]=useState(() => external.snapshot ?? clone(defaultValue));
  if (external.source !== value || !isEqual(external.snapshot, value)) {
    const snapshot = value === undefined ? undefined : clone(value);
    setExternal({source:value, snapshot});
    if (snapshot !== undefined) setLocal(snapshot);
  }
  const model=useRef(local);
  const change=useRef(onChange), pending=useRef<Pending|null>(null);
  const active=useRef(false);
  function cancel(){
    if(pending.current)clearTimeout(pending.current.timer);
    pending.current=null;
  }
  function schedule(next:Pending,delay:number){
    cancel();if(!active.current)return;pending.current=next;
    const send=()=>{if(pending.current===next){pending.current=null;change.current?.(next.value,next.field);}};
    if(Number.isFinite(delay) && delay>0)next.timer=setTimeout(send,delay);else send();
  }
  useLayoutEffect(()=>{model.current=local;change.current=onChange;},[local,onChange]);
  useLayoutEffect(()=>{
    if(external.snapshot!==undefined && pending.current && !isEqual(external.snapshot,pending.current.value))cancel();
  },[external]);
  useLayoutEffect(()=>{if(pending.current)schedule({...pending.current},changeDebounce);},[changeDebounce]);
  useLayoutEffect(()=>{active.current=true;return ()=>{active.current=false;cancel();};},[]);
  const [folded,setFold]=useState(collapsed ?? defaultCollapsed);
  const [previousCollapsed,setPreviousCollapsed]=useState(collapsed);
  const currentFolded = useRef(folded);
  if(previousCollapsed!==collapsed){
    setPreviousCollapsed(collapsed);
    if(collapsed!==undefined)setFold(collapsed);
  }
  useLayoutEffect(() => { currentFolded.current = folded; }, [folded]);
  function toggleCollapsed() {
    if (!active.current) return;
    const next = !currentFolded.current;
    currentFolded.current = next;
    setFold(next);
    onCollapsedChange?.(next);
  }
  const gridCols=gridProps?.cols ?? cols;
  const width=useViewportWidth(typeof gridCols==="object", form);
  const count=resolveGridCols(resolveGridValue(gridCols,width,1));
  const [span,setSpan]=useState(1);
  useLayoutEffect(()=>{
    const actions=actionNode.current,grid=actions?.closest(".c-grid"),win=actions?.ownerDocument.defaultView;
    if(!actions || !grid || !win)return;
    let measuring=true;
    const measure=()=>{
      if(!measuring)return;
      const width=grid.getBoundingClientRect().width;
      if(width<=0)return;
      const gap=parseFloat(win.getComputedStyle(grid).columnGap)||0,actionGap=parseFloat(win.getComputedStyle(actions).columnGap)||0;
      const nodes=[...actions.children];
      const required=nodes.reduce((sum,n)=>sum+n.getBoundingClientRect().width,0)+Math.max(0,nodes.length-1)*actionGap;
      setSpan(Math.min(count,Math.max(1,Math.ceil((required+gap-0.5)/((width+gap)/count)))));
    };
    measure();
    const observer=win.ResizeObserver && new win.ResizeObserver(measure);
    for(const node of [grid,actions,...actions.children])observer?.observe(node,{box:"border-box"});
    const viewport=win.visualViewport;
    win.addEventListener("resize",measure,{passive:true});
    viewport?.addEventListener("resize",measure,{passive:true});
    viewport?.addEventListener("scroll",measure,{passive:true});
    return ()=>{
      measuring=false;
      observer?.disconnect();
      win.removeEventListener("resize",measure);
      viewport?.removeEventListener("resize",measure);
      viewport?.removeEventListener("scroll",measure);
    };
  },[actions,collapsible,count,folded,fields,gridProps?.colGap]);
  function edit(field:FilterFormField,next:unknown){
    if (!active.current) return;
    const updated=withClonedFieldValue(model.current,field.field,next);
    model.current=updated;setLocal(updated);
    if(!active.current || !isEqual(model.current,updated))return;
    if(field.autoEmitChange!==false)schedule({field:field.field,value:clone(updated)},changeDebounce);
    else cancel();
  }
  return <Form {...formProps} ref={form} model={local} layout="vertical" onModelChange={next=>{cancel();model.current=next;setLocal(next);}}
    className={["c-filter-form",count<=1 && "c-filter-form--stacked",className].filter(Boolean).join(" ")}>
    <Grid cols={cols} colGap={16} rowGap={16} collapsedRows={count<=2 ? 2 : 1} collapsed={folded} {...gridProps}>
      {fields.map((field,index)=>{
        if (field.visible === false || (typeof field.component === "string" && !Object.hasOwn(fieldMap, field.component))) return null;
        const entry=typeof field.component==="string" ? fieldMap[field.component] : field.component;
        if(!entry)return null;
        const registration="component" in entry ? entry : {component:entry};
        const Editor=registration.component,props={...registration.defaultProps,...field.props};
        return <GridItem {...field.gridItemProps} key={field.field+"-"+index}>
          <FormItem field={field.field} label={field.label} {...field.formItemProps}>
            <Editor {...props} value={fieldValue(local,field.field) ?? null} onChange={(next:unknown,...args:unknown[])=>{
              if(typeof props.onChange==="function")props.onChange(next,...args);edit(field,next);}}
              onKeyUp={(event:React.KeyboardEvent)=>{if(typeof props.onKeyUp==="function")props.onKeyUp(event);
                if(active.current && event.key==="Enter" && !event.defaultPrevented && !event.nativeEvent.isComposing && event.nativeEvent.keyCode!==229){
                  cancel();change.current?.(clone(model.current),field.field);}}}
              onBlur={(event:React.FocusEvent)=>{if(typeof props.onBlur==="function")props.onBlur(event);
                if(field.autoEmitChange===false)schedule({value:clone(model.current),field:field.field},changeDebounce);}}/>
          </FormItem></GridItem>;
      })}
      {(collapsible || actions!=null) && <GridItem suffix span={count<=2 ? 2 : span}>{({overflow})=>
        <FormItem hideLabel className="c-filter-form__action-item"><div className="c-filter-form__actions" ref={actionNode}>
          {collapsible && (overflow || !folded) && <Link role="button" tabIndex={0} size="sm"
            className="c-filter-form__collapse" aria-expanded={!folded}
            icon={folded ? <IconDownCircle /> : <IconUpCircle />}
            onClick={toggleCollapsed}
            onKeyDown={event => {
              if (event.key === "Enter") { event.preventDefault(); toggleCollapsed(); }
              else if (event.key === " ") { event.preventDefault(); }
            }}
            onKeyUp={event => {
              if (event.key === " ") { event.preventDefault(); toggleCollapsed(); }
            }}>
            {t(folded ? "filterForm.expandMore" : "filterForm.collapseMore")}</Link>}
          {actions!=null && <div className="c-filter-form__action-slot">{actions}</div>}</div></FormItem>}</GridItem>}
    </Grid></Form>;
});
export const FilterForm = withPropsDefaults<FilterFormProps, FilterFormInstance>(FilterFormControl, filterFormProps);
