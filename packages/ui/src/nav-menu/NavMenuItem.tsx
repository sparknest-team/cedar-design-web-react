"use client";
import {inertAttribute} from "../_utils/inert";
import {resolveFocusedElement} from "../_utils/focusable";
import {withPropsDefaults} from "../_utils/with-props-defaults";
import {navMenuItemProps} from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {forwardRef, useContext,useId,useImperativeHandle,useMemo,useRef,useState,
  type CSSProperties,type HTMLAttributes,type ReactNode,type Ref} from "react";
import {Trigger,type TriggerProps} from "../trigger";
import {ItemContext} from "./ItemContext";
import {NavMenu,type NavMenuProps} from "./NavMenu";
import {createNavMenuTree} from "./tree";
import type {NavMenuContent,NavMenuFieldNames,NavMenuKey,NavMenuOption,NavMenuPopupLayout} from "./types";

export interface NavMenuItemInstance {
  close():void;
  select(key:NavMenuKey|null,event?:Event):void;
  setOpen(open:boolean):void;
}
export interface NavMenuItemSlotContext extends Pick<NavMenuItemInstance,"select"|"close"> {
  value:NavMenuKey|null;
  selectedOption?:NavMenuOption;
  active:boolean;
  open:boolean;
}
type Slot=ReactNode|((scope:NavMenuItemSlotContext)=>ReactNode);
function ItemSlot({slot,scope}:{slot:Slot;scope:NavMenuItemSlotContext}) {
  return typeof slot==="function" ? slot(scope) : slot;
}
export interface NavMenuItemProps extends Omit<HTMLAttributes<HTMLDivElement>,"children"|"content"|"onSelect"|"defaultValue"> {
  ref?:Ref<NavMenuItemInstance>;
  name?:NavMenuKey;
  label?:NavMenuContent;
  children?:Slot;
  content?:Slot;
  options?:NavMenuOption[];
  fieldNames?:NavMenuFieldNames;
  optionsMode?:NavMenuProps["mode"];
  value?:NavMenuKey|null;
  defaultValue?:NavMenuKey|null;
  onValueChange?:(key:NavMenuKey|null)=>void;
  onSelect?:(key:NavMenuKey|null,option?:NavMenuOption,event?:Event)=>void;
  disabled?:boolean;
  highlight?:boolean;
  open?:boolean;
  defaultOpen?:boolean;
  onOpenChange?:(open:boolean)=>void;
  hideOnSelect?:boolean;
  unmountOnClose?:boolean;
  placement?:TriggerProps["placement"];
  trigger?:TriggerProps["trigger"];
  popupContainer?:TriggerProps["popupContainer"];
  popupClass?:string;
  popupStyle?:CSSProperties;
  popupLayout?:NavMenuPopupLayout;
  renderOptionLabel?:NavMenuProps["renderLabel"];
  renderOptionIcon?:NavMenuProps["renderIcon"];
  renderOptionExtra?:NavMenuProps["renderExtra"];
}
const empty:NavMenuOption[]=[];
const ItemControl=forwardRef<NavMenuItemInstance,NavMenuItemProps>(function NavMenuItem({name,label,children,content,options=empty,fieldNames,optionsMode,value,defaultValue=null,
  onValueChange,onSelect,disabled,highlight,open,defaultOpen=false,onOpenChange,hideOnSelect=true,
  unmountOnClose=false,placement="bottom-start",trigger="click",popupContainer,popupClass,popupStyle,popupLayout="dropdown",
  renderOptionLabel,renderOptionIcon,renderOptionExtra,id,className,onKeyDown,onClick,...attrs},ref) {
  const group=useContext(ItemContext), token=useRef(Symbol()), generated=useId();
  const entry=useRef<HTMLDivElement>(null),panel=useRef<HTMLDivElement>(null);
  const [localOpen,setLocalOpen]=useState(defaultOpen),[localValue,setLocalValue]=useState(defaultValue);
  const tree=useMemo(()=>createNavMenuTree(options,fieldNames),[options,fieldNames]);
  const current=value===undefined ? localValue : value;
  const selected=current==null ? undefined : tree.byKey.get(current);
  const active=name!==undefined && group ? group.active===name : selected?.type==="item";
  const custom=content!=null, hasPopup=custom || options.length>0, blocked=disabled || group?.disabled;
  const shown=!!(hasPopup && !blocked && (open ?? localOpen));
  const [visited,setVisited]=useState(shown);
  if(shown && !visited)setVisited(true);
  const entryId=id ?? (custom ? generated : undefined);
  const generation=useRef(0);
  const commands = useRef<(Omit<NavMenuItemInstance,"close"> & {close(origin?:Element|null):void}) | null>(null);
  function setOpen(next:boolean) {
    generation.current++;
    if(next && (!hasPopup || blocked || group?.activate(token.current)===false))return;
    if(next===shown)return;
    if(open===undefined)setLocalOpen(next);
    onOpenChange?.(next);
  }
  function focusedElement() {
    for(const element of [entry.current,panel.current]) {
      const root=element?.getRootNode();
      if(root && root!==element?.ownerDocument && "activeElement" in root && root.activeElement)
        return resolveFocusedElement(root.activeElement as Element);
    }
    return resolveFocusedElement(entry.current?.ownerDocument.activeElement ?? null);
  }
  function focusAfter(next:boolean,origin:Element|null) {
    const element=entry.current,ticket=++generation.current;
    queueMicrotask(()=>{
      if(!element?.isConnected || entry.current!==element || ticket!==generation.current ||
        element.getAttribute("aria-expanded")!==String(next) || element.getAttribute("aria-disabled")==="true")return;
      const doc=element.ownerDocument;
      const focused=focusedElement();
      if(focused!==origin && focused!==doc.body)return;
      const target=next ? panel.current?.querySelector<HTMLElement>('[data-nav-item]:not([aria-disabled="true"]),button:not(:disabled),input:not(:disabled),[tabindex="0"]') : element;
      target?.focus();
    });
  }
  function close(origin=focusedElement()){setOpen(false);focusAfter(false,origin);}
  function select(key:NavMenuKey|null,event?:Event) {
    const node=key==null ? undefined : tree.byKey.get(key);
    if(blocked || (node && (node.disabled || node.type!=="item" || node.children.length)))return;
    const origin=focusedElement();
    if(value===undefined)setLocalValue(key);
    if(name!==undefined)group?.select(name);
    if (!commands.current) return;
    onValueChange?.(key);
    if (!commands.current) return;
    onSelect?.(key,node?.option,event);
    if(hideOnSelect)commands.current?.close(origin);
  }
  useLayoutEffect(() => { commands.current = {close,select,setOpen}; });
  useLayoutEffect(() => () => { commands.current = null; }, []);
  const closer=useRef<(restore:boolean)=>void>(()=>{});
  useLayoutEffect(()=>{closer.current=restore=>{if(shown){if(restore)close();else setOpen(false);}};});
  const register=group?.register,activate=group?.activate;
  useLayoutEffect(()=>register?.(token.current,name,restore=>closer.current(restore)),[register,name]);
  useLayoutEffect(()=>{if(shown)activate?.(token.current);},[shown,activate]);
  useLayoutEffect(()=>()=>{generation.current++;},[options,fieldNames,placement,popupLayout,trigger,blocked]);
  const [handle] = useState<NavMenuItemInstance>(() => ({
    close: () => commands.current?.close(),
    select: (key, event) => commands.current?.select(key, event),
    setOpen: next => commands.current?.setOpen(next),
  }));
  useImperativeHandle(ref,()=>handle,[handle]);
  const scope={value:current,selectedOption:selected?.option,active,open:shown,select:handle.select,close:handle.close};
  const [position,setPosition]=useState<CSSProperties>({});
  useLayoutEffect(()=>{
    const anchor=entry.current, win=anchor?.ownerDocument.defaultView;
    if(!shown || !anchor || !win || popupLayout==="dropdown")return;
    function measure(){
      if(!anchor || !win)return;
      const {bottom,left,right}=anchor.getBoundingClientRect();
      const top=Math.max(0,bottom),height="calc(100dvh - "+top+"px)";
      if(popupLayout==="full-height"){
        const edge=placement?.startsWith("right") ? {left:Math.max(0,Math.min(right,win.innerWidth)),right:"auto"} :
          placement?.startsWith("left") ? {left:"auto",right:Math.max(0,win.innerWidth-left)} : {right:0};
        const inset=typeof edge.left==="number" ? edge.left : Number(edge.right);
        setPosition({position:"fixed",top:0,bottom:0,maxHeight:"100dvh",width:"var(--c-nav-menu-panel-width)",...edge,
          ...(placement?.startsWith("left") || placement?.startsWith("right") ? {minWidth:0,maxWidth:"calc(100vw - "+inset+"px)"} : {})});
      }else setPosition({position:"fixed",left:0,right:0,top,maxHeight:height,height:popupLayout==="full" ? height : undefined});
    }
    measure();
    const observer=win.ResizeObserver && new win.ResizeObserver(measure);
    observer?.observe(anchor);
    win.addEventListener("scroll",measure,true);win.addEventListener("resize",measure);
    return ()=>{observer?.disconnect();win.removeEventListener("scroll",measure,true);win.removeEventListener("resize",measure);};
  },[shown,placement,popupLayout]);
  const caption=selected ? selected.option[tree.names.label] as NavMenuContent : label;
  return <li role="none" className="c-nav-menu__node"><Trigger open={shown} onOpenChange={setOpen}
    disabled={blocked || !hasPopup} trigger={trigger} placement={placement} unmountOnClose={unmountOnClose}
    popupClass={popupClass ?? group?.popupClass} popupContainer={popupContainer ?? group?.popupContainer} popupOffset={4} escToClose={false}
    content={(shown || visited) && <div ref={panel} role={custom ? "dialog" : undefined}
      aria-labelledby={custom ? attrs["aria-labelledby"]?.trim() || entryId : undefined}
      {...(!shown && inertAttribute)} aria-hidden={!shown || undefined} style={{...(popupLayout!=="dropdown" && position),...popupStyle}}
      className={["c-nav-menu__popup","c-nav-menu--"+(group?.size ?? "md"),"c-nav-menu__panel--"+popupLayout,custom && "c-nav-menu__panel--custom"].filter(Boolean).join(" ")}
      onKeyDown={e=>{if(!e.defaultPrevented && !e.nativeEvent.isComposing && e.nativeEvent.keyCode!==229 && e.key==="Escape"){
        e.preventDefault();e.stopPropagation();close();}}}>
      {custom ? <ItemSlot slot={content} scope={scope}/> : <NavMenu options={options} value={current} mode={optionsMode} fieldNames={fieldNames}
        size={group?.size} popupContainer={popupContainer ?? group?.popupContainer}
        renderLabel={renderOptionLabel} renderIcon={renderOptionIcon} renderExtra={renderOptionExtra}
        onSelect={(key,_option,event)=>select(key,event)}/>}</div>}>
    <div {...attrs} id={entryId} ref={entry} role="menuitem" data-nav-item="" tabIndex={blocked ? -1 : 0}
      aria-disabled={blocked || undefined} aria-expanded={hasPopup ? shown : undefined}
      aria-haspopup={hasPopup ? custom ? "dialog" : "menu" : undefined}
      className={["c-nav-menu__item",(highlight ?? active) && "c-nav-menu--active",blocked && "c-nav-menu--disabled",className].filter(Boolean).join(" ")}
      onClick={e=>{if(blocked){e.preventDefault();return;}onClick?.(e);
        if(!e.defaultPrevented && !hasPopup && group?.activate(token.current)!==false && name!==undefined)group?.select(name);}}
      onKeyDown={e=>{onKeyDown?.(e);
        if(blocked || e.defaultPrevented || e.nativeEvent.isComposing || e.nativeEvent.keyCode===229 || e.target!==e.currentTarget)return;
        if(hasPopup && e.key==="ArrowDown"){const origin=focusedElement();e.preventDefault();e.stopPropagation();setOpen(true);focusAfter(true,origin);}
        else if(e.key==="Enter" || e.key===" "){e.preventDefault();e.stopPropagation();if(hasPopup)setOpen(!shown);else e.currentTarget.click();}}}>
      {children!=null ? <ItemSlot slot={children} scope={scope}/> : <><span className="c-nav-menu__label">{typeof caption==="function" ?
        caption({option:selected?.option ?? {},level:0,expanded:shown,active:selected?.type==="item"}) : caption}</span>
        {hasPopup && <span aria-hidden="true" className="c-nav-menu__arrow">⌄</span>}</>}</div></Trigger></li>;
});
export const NavMenuItem=withPropsDefaults<NavMenuItemProps,NavMenuItemInstance>(ItemControl,navMenuItemProps);
