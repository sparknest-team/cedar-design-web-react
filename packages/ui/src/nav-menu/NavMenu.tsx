"use client";
import {withPropsDefaults} from "../_utils/with-props-defaults";
import {navMenuProps} from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { inertAttribute } from "../_utils/inert";
import {forwardRef, useCallback,useContext,useImperativeHandle,useMemo,useRef,useState,
  type CSSProperties,type HTMLAttributes,type KeyboardEvent,type ReactNode,type Ref} from "react";
import type {ComponentSize} from "../_utils/constant";
import {SiderContext} from "../layout/Layout";
import {Trigger,type TriggerProps} from "../trigger";
import {ItemContext} from "./ItemContext";
import {NavMenuItem} from "./NavMenuItem";
import { useI18n } from "../locale/runtime";
import { navMenuDefault } from "../locale/defaults/nav-menu";
import {createNavMenuTree,withNavMenuOverflow} from "./tree";
import type {NavMenuContent,NavMenuExpose,NavMenuFieldNames,NavMenuKey as Key,NavMenuMode,NavMenuNode,
  NavMenuOption,NavMenuRenderContext} from "./types";

export interface NavMenuProps extends Omit<HTMLAttributes<HTMLElement>,"onSelect"|"onChange"|"defaultValue"|"children"> {
  ref?:Ref<NavMenuExpose>;
  children?:ReactNode;
  responsive?:boolean;
  overflowLabel?:string;
  activeItem?:Key|null;
  defaultActiveItem?:Key|null;
  onActiveItemChange?:(key:Key|null)=>void;
  options?:NavMenuOption[];
  fieldNames?:NavMenuFieldNames;
  value?:Key|null;
  defaultValue?:Key|null;
  expandedKeys?:Key[];
  defaultExpandedKeys?:Key[];
  defaultExpandAll?:boolean;
  autoExpandSelected?:boolean;
  accordion?:boolean;
  mode?:NavMenuMode;
  collapsed?:boolean;
  defaultCollapsed?:boolean;
  size?:ComponentSize;
  disabled?:boolean;
  indent?:number;
  rootIndent?:number;
  collapsedWidth?:number;
  iconSize?:number;
  popupClass?:string;
  popupContainer?:TriggerProps["popupContainer"];
  onChange?:(key:Key)=>void;
  onSelect?:(key:Key,option:NavMenuOption,event:Event)=>void;
  onExpandedKeysChange?:(keys:Key[])=>void;
  onCollapsedChange?:(collapsed:boolean)=>void;
  nodeProps?:(context:NavMenuRenderContext)=>HTMLAttributes<HTMLDivElement>;
  renderLabel?:(context:NavMenuRenderContext)=>ReactNode;
  renderIcon?:(context:NavMenuRenderContext)=>ReactNode;
  renderExtra?:(context:NavMenuRenderContext)=>ReactNode;
}
const empty:NavMenuOption[]=[];
const base="c-nav-menu";
function focusRoot(element: HTMLElement): Document | ShadowRoot {
  return element.getRootNode() as Document | ShadowRoot;
}
function move(event:KeyboardEvent<HTMLElement>,items:HTMLElement[],next:string,previous:string) {
  const focused=focusRoot(event.currentTarget).activeElement;
  const index=items.findIndex(item=>item===focused);
  if(index<0 || !["Home","End",next,previous].includes(event.key))return;
  event.preventDefault();
  event.stopPropagation();
  const target=event.key==="Home" ? 0 : event.key==="End" ? items.length-1 :
    (index+(event.key===next ? 1 : -1)+items.length)%items.length;
  items[target]?.focus();
}
const NavMenuRoot=forwardRef<NavMenuExpose,NavMenuProps>(function NavMenuRoot({children,responsive=true,overflowLabel,activeItem,defaultActiveItem=null,onActiveItemChange,options=empty,fieldNames,value,defaultValue=null,expandedKeys,defaultExpandedKeys=[],
  defaultExpandAll=false,autoExpandSelected=true,accordion=false,mode="vertical",collapsed,defaultCollapsed=false,
  size="md",disabled=false,indent=24,rootIndent=12,collapsedWidth=56,iconSize=20,popupClass,popupContainer,
  onChange,onSelect,onExpandedKeysChange,onCollapsedChange,nodeProps,renderLabel,renderIcon,renderExtra,
  className,style,onKeyDown,dir,...attrs},ref) {
  const source=useMemo(()=>createNavMenuTree(options,fieldNames),[options,fieldNames]);
  const canOverflow=mode==="horizontal" && responsive && children==null;
  const {i18nMessage}=useI18n(navMenuDefault);
  const moreLabel=overflowLabel ?? i18nMessage.navMenu?.more ?? "更多";
  const [count,setCount]=useState(Infinity);
  const {tree,more}=useMemo(()=>withNavMenuOverflow(source,canOverflow ? count : Infinity,moreLabel),
    [source,canOverflow,count,moreLabel]);
  const [localItem,setLocalItem]=useState(defaultActiveItem);
  const active=activeItem===undefined ? localItem : activeItem;
  const closers=useRef(new Map<symbol,(restore:boolean)=>void>());
  const names=useRef(new Map<Key,symbol>());
  const activation=useRef(0);
  const register=useCallback((id:symbol,name:Key|undefined,close:(restore:boolean)=>void)=>{
    if(name!==undefined){
      if(names.current.has(name))throw new Error("NavMenu.Item duplicate name: "+name);
      names.current.set(name,id);
    }
    closers.current.set(id,close);
    return ()=>{
      closers.current.delete(id);
      if(name!==undefined && names.current.get(name)===id)names.current.delete(name);
    };
  },[]);
  const activateItem=useCallback((id?:symbol,restore=false)=>{
    const ticket=++activation.current;
    for(const [other,close] of [...closers.current]){
      if(ticket!==activation.current)return false;
      if(other!==id && closers.current.get(other)===close)close(restore);
    }
    return ticket===activation.current;
  },[]);
  useLayoutEffect(()=>()=>{activation.current++;},[]);
  function setActiveItem(key:Key|null){
    if(key===active)return;
    if(activeItem===undefined)setLocalItem(key);
    onActiveItemChange?.(key);
  }
  const sider=useContext(SiderContext);
  const [localCollapsed,setLocalCollapsed]=useState(defaultCollapsed);
  const compact=mode!=="horizontal" && (collapsed ?? sider?.collapsed ?? localCollapsed);
  const floating=mode==="horizontal" || compact;
  const [localValue,setLocalValue]=useState(defaultValue);
  const selected=value===undefined ? localValue : value;
  const path=tree.ancestors(selected);
  const [localExpanded,setLocalExpanded]=useState(()=>[...new Set([
    ...(defaultExpandAll ? [...tree.byKey.values()].filter(n=>n.type==="item" && n.children.length).map(n=>n.key) : defaultExpandedKeys),
    ...(!floating && autoExpandSelected ? path.filter(n=>!n.disabled).map(n=>n.key) : []),
  ])]);
  const expanded=expandedKeys ?? localExpanded;
  const committedExpanded=useRef(expanded);
  useLayoutEffect(()=>{committedExpanded.current=expanded;},[expanded]);
  const root=useRef<HTMLElement>(null), elements=useRef(new Map<Key,HTMLDivElement>());
  const measure=useRef<HTMLDivElement>(null);
  const lostFocus=useRef<{key:Key;origin:HTMLElement}|null>(null);
  const resize=useCallback(()=>{
    const nav=root.current, row=measure.current;
    if(!nav || !row || !nav.clientWidth)return;
    const widths=Array.from(row.children,el=>el.getBoundingClientRect().width);
    const moreWidth=widths.pop() ?? 0;
    let available=nav.clientWidth-moreWidth;
    const next=widths.reduce((sum,width)=>sum+width,0)<=nav.clientWidth ? Infinity :
      widths.findIndex(width=>{available-=width;return available<0;});
    if(next===count)return;
    const focused=nav.ownerDocument.activeElement;
    for(const [key,el] of elements.current)if(el===focused){lostFocus.current={key,origin:el};break;}
    setCount(next);
  },[count]);
  useLayoutEffect(()=>{
    const nav=root.current,row=measure.current,win=nav?.ownerDocument.defaultView;
    if(!canOverflow || !nav || !row || !win)return;
    resize();
    const observer=win.ResizeObserver && new win.ResizeObserver(resize);
    for(const element of [nav,row,...row.children])observer?.observe(element);
    win.addEventListener("resize",resize);
    return ()=>{observer?.disconnect();win.removeEventListener("resize",resize);};
  },[canOverflow,source,moreLabel,resize,size,rootIndent,renderLabel,renderIcon,renderExtra,nodeProps]);
  useLayoutEffect(()=>{
    const saved=lostFocus.current;
    lostFocus.current=null;
    if(!saved || disabled || saved.origin.isConnected || root.current?.ownerDocument.activeElement!==saved.origin.ownerDocument.body)return;
    const same=elements.current.get(saved.key);
    const target=same && !same.closest("[hidden],[inert]") ? same : elements.current.get(more.key) ??
      root.current?.querySelector<HTMLElement>('[data-nav-item]:not([aria-disabled="true"])');
    target?.focus();
  },[tree,disabled,more.key]);
  const [focusKey,setFocusKey]=useState<Key>();
  const [direction,setDirection]=useState(dir==="rtl" ? "rtl" : "ltr");
  useLayoutEffect(()=>{
    const el=root.current,win=el?.ownerDocument.defaultView;
    if(!el || !win)return;
    const update=()=>setDirection(win.getComputedStyle(el).direction==="rtl" || el.closest("[dir]")?.getAttribute("dir")==="rtl" ? "rtl" : "ltr");
    update();
    const observer=new win.MutationObserver(update);
    for(let parent:HTMLElement|null=el;parent;parent=parent.parentElement)
      observer.observe(parent,{attributes:true,attributeFilter:["dir","class","style"]});
    return ()=>observer.disconnect();
  },[]);
  function updateExpanded(next:Key[]) {
    if(next.length===expanded.length && next.every((key,i)=>expanded[i]===key))return;
    if(expandedKeys===undefined)setLocalExpanded(next);
    onExpandedKeysChange?.(next);
  }
  const prior=useRef({tree,selected});
  useLayoutEffect(()=>{
    if(prior.current.tree===tree && prior.current.selected===selected)return;
    prior.current={tree,selected};
    const valid=expanded.filter(key=>tree.byKey.has(key));
    const parents=path.filter(n=>!n.disabled).map(n=>n.key);
    updateExpanded(!autoExpandSelected || floating ? valid : accordion ? parents : [...new Set([...valid,...parents])]);
  });
  function expand(node:NavMenuNode,open:boolean) {
    if(open && (disabled || node.disabled || !activateItem()))return;
    let keys=expanded.filter(key=>{
      const branch=tree.byKey.get(key);
      if(!branch)return false;
      const chain=[...tree.ancestors(key),branch];
      return open ? !(accordion || floating) || !chain.some(n=>n.key!==node.key && n.parent===node.parent)
        : !chain.some(n=>n.key===node.key);
    });
    if(open && !keys.includes(node.key))keys=[...keys,node.key];
    updateExpanded(keys);
  }
  function showOption(key:Key|null=selected) {
    const parents=tree.ancestors(key).filter(n=>!n.disabled).map(n=>n.key);
    updateExpanded(accordion ? parents : [...new Set([...expanded,...parents])]);
  }
  const generation = useRef(0);
  const commands = useRef<NavMenuExpose | null>(null);
  useLayoutEffect(() => () => { commands.current = null; }, []);
  useLayoutEffect(() => () => { generation.current++; },
    [tree, disabled, compact, mode, responsive, collapsed, localCollapsed, sider?.collapsed]);
  async function scrollTo(key: Key | null = selected) {
    if (disabled) return;
    const ticket = ++generation.current;
    showOption(key);
    if (key == null || ticket !== generation.current || !commands.current) return;
    await new Promise<void>(resolve => {
      const win = root.current?.ownerDocument.defaultView;
      if (win?.requestAnimationFrame) win.requestAnimationFrame(() => resolve());
      else setTimeout(resolve, 0);
    });
    if (ticket !== generation.current || !commands.current) return;
    const target = elements.current.get(key);
    if (target?.isConnected && !target.closest("[hidden],[inert]")) {
      target.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    }
  }
  useLayoutEffect(() => {
    commands.current = {
      resize,
      close() { activateItem(undefined, true); },
      setActiveItem,
      showOption,
      scrollTo,
      setCollapsed(next) {
        if (collapsed === undefined && !sider) setLocalCollapsed(next);
        onCollapsedChange?.(next);
      },
    };
  });
  useImperativeHandle(ref, () => ({
    resize: () => commands.current?.resize(),
    close: () => commands.current?.close(),
    setActiveItem: key => commands.current?.setActiveItem(key),
    showOption: key => commands.current?.showOption(key),
    async scrollTo(key) {
      await commands.current?.scrollTo(key);
    },
    setCollapsed: next => commands.current?.setCollapsed(next),
  }), []);
  const forward=direction==="rtl" ? "ArrowLeft" : "ArrowRight";
  const backward=direction==="rtl" ? "ArrowRight" : "ArrowLeft";
  const selector='[data-nav-item]:not([aria-disabled="true"])';
  const visible=[...tree.byKey.values()].filter(n=>n.type==="item" && !n.disabled &&
    !disabled && tree.ancestors(n.key).every(parent=>expanded.includes(parent.key)));
  const tabKey=visible.some(n=>n.key===focusKey) ? focusKey : visible[0]?.key;
  function render(node:NavMenuNode,popup=false,measuring=false):ReactNode {
    const {key,option,level}=node, id=typeof key+":"+key;
    const branch=node.children.length>0, open=expanded.includes(key), blocked=disabled || node.disabled;
    const scope={option,level,active:selected===key && node.type==="item",expanded:open};
    const content=(field:string,renderer?:NavMenuProps["renderLabel"])=>{
      if(renderer)return renderer(scope);
      const raw=option[field] as NavMenuContent;
      return typeof raw==="function" ? raw(scope) : raw;
    };
    const label=content(tree.names.label,renderLabel);
    if(measuring){
      const custom={...option.props,...nodeProps?.(scope)};
      return <div key={id} className={[base+"__item",custom.className].filter(Boolean).join(" ")} style={{...custom.style,paddingInlineStart:rootIndent}}>
        <span className={base+"__icon"}>{content("icon",renderIcon)}</span><span className={base+"__label"}>{label}</span>
        <span className={base+"__extra"}>{content("extra",renderExtra)}</span>
        {(branch || node===more) && <span className={base+"__arrow"}>›</span>}</div>;
    }
    if(node.type==="divider")return <li key={id} role="separator" className={base+"__divider"}/>;
    if(node.type==="group")return <li key={id} role="group" className={base+"__group"}>
      <div className={base+"__group-label"} hidden={compact && !popup}>{label}</div>
      <ul role="group" className={base+"__list"}>{node.children.map(child=>render(child,popup))}</ul></li>;
    const custom={...option.props,...nodeProps?.(scope)};
    function activate(event:Event) {
      if(branch){expand(node,!open);return;}
      const nav=root.current;
      if(!nav)return;
      const document=nav.ownerDocument;
      const origin=document.activeElement;
      const ticket=++generation.current;
      if(!activateItem() || ticket!==generation.current)return;
      if(value===undefined)setLocalValue(key);
      onChange?.(key);
      if(ticket!==generation.current)return;
      onSelect?.(key,option,event);
      if(!floating || ticket!==generation.current)return;
      updateExpanded([]);
      const restoreFocus=()=>{
        if(ticket!==generation.current || committedExpanded.current.length || root.current!==nav)return;
        const focused=document.activeElement;
        if(focused && focused!==origin && focused!==document.body && focused.isConnected)return;
        elements.current.get(tree.ancestors(key)[0]?.key ?? key)?.focus();
      };
      if(document.defaultView?.requestAnimationFrame)document.defaultView.requestAnimationFrame(restoreFocus);
      else setTimeout(restoreFocus,0);
    }
    const item=<div {...custom} role="menuitem" data-nav-item="" data-nav-key={String(key)}
      ref={el=>{if(el)elements.current.set(key,el);else elements.current.delete(key);}}
      tabIndex={!blocked && key===tabKey ? 0 : -1} aria-current={scope.active ? "page" : undefined}
      aria-disabled={blocked || undefined} aria-expanded={branch ? open : undefined} aria-haspopup={branch && floating ? "menu" : undefined}
      aria-label={compact && !popup && (typeof label==="number" || typeof label==="string") ? String(label) : custom["aria-label"]}
      style={{...custom.style,paddingInlineStart:rootIndent+(floating ? 0 : level*indent)}}
      className={[base+"__item",scope.active && base+"--selected",path.includes(node) && base+"--active",
        blocked && base+"--disabled",compact && !popup && base+"--icon-only",custom.className].filter(Boolean).join(" ")}
      onFocus={e=>{custom.onFocus?.(e);if(!blocked)setFocusKey(key);}}
      onClick={e=>{custom.onClick?.(e);if(!blocked && !e.defaultPrevented)activate(e.nativeEvent);}}
      onKeyDown={e=>{
        custom.onKeyDown?.(e);
        if(blocked || e.defaultPrevented || (e.nativeEvent.isComposing || e.nativeEvent.keyCode===229) || e.target!==e.currentTarget)return;
        const activation=e.key==="Enter" || e.key===" ";
        if(branch && (e.key===(mode==="horizontal" && !popup ? "ArrowDown" : forward) || (floating && !open && activation))){
          e.preventDefault();e.stopPropagation();
          const origin=e.currentTarget, ticket=++generation.current;
          expand(node,true);
          queueMicrotask(()=>{if(ticket===generation.current && origin.getAttribute("aria-expanded")==="true" && focusRoot(origin).activeElement===origin)
            visibleChild(node)?.focus();});return;
        }
        if(!floating && open && e.key===backward){e.preventDefault();e.stopPropagation();expand(node,false);return;}
        if(activation){e.preventDefault();e.stopPropagation();activate(e.nativeEvent);}
      }}>
      <span className={base+"__icon"}>{content("icon",renderIcon)}</span><span className={base+"__label"}>{label}</span>
      <span className={base+"__extra"}>{content("extra",renderExtra)}</span>
      {branch && <span aria-hidden="true" className={base+"__arrow"}>{open ? "⌄" : direction==="rtl" ? "‹" : "›"}</span>}
    </div>;
    const children=branch && (floating || open) && <ul role={floating ? "menu" : "group"} data-nav-panel={floating ? "" : undefined}
      className={floating ? base+"__popup "+base+"--"+size : base+"__list"} dir={direction} onKeyDown={e=>{
        if(!floating || e.defaultPrevented || (e.nativeEvent.isComposing || e.nativeEvent.keyCode===229))return;
        if(e.key==="Escape" || e.key===backward){e.preventDefault();e.stopPropagation();const reference=elements.current.get(key), scope=focusRoot(e.currentTarget), origin=scope.activeElement, ticket=++generation.current;
          expand(node,false);
          queueMicrotask(()=>{if(ticket!==generation.current || !reference?.isConnected || reference.getAttribute("aria-expanded")!=="false")return;
            const doc=reference.ownerDocument;
            if((origin && scope.activeElement===origin) || doc.activeElement===doc.body)reference.focus();});}
        else move(e,[...e.currentTarget.querySelectorAll<HTMLElement>(selector)].filter(el=>el.closest("[data-nav-panel]")===e.currentTarget),"ArrowDown","ArrowUp");
      }}>{node.children.map(child=>render(child,floating))}</ul>;
    return <li key={id} role="none" className={base+"__node"}>{floating && branch ?
      <Trigger trigger="hover" disabled={blocked} open={open} onOpenChange={next=>expand(node,next)} escToClose={false}
        popupContainer={popupContainer} popupClass={popupClass} popupOffset={4} placement={mode==="horizontal" && !popup ? "bottom-start" : direction==="rtl" ? "left-start" : "right-start"}
        content={children}>{item}</Trigger> : <>{item}{children}</>}</li>;
  }
  function visibleChild(node:NavMenuNode):HTMLDivElement|undefined {
    for(const child of node.children)if(!child.disabled){
      const el=child.type==="group" ? visibleChild(child) : elements.current.get(child.key);
      if(el)return el;
    }
  }
  return <ItemContext.Provider value={{active,select:setActiveItem,activate:activateItem,register,disabled,size,popupContainer,popupClass}}><nav {...attrs} ref={root} dir={dir} style={{...style,"--c-nav-menu-icon-size":iconSize+"px",...(compact ? {width:collapsedWidth} : {})} as CSSProperties}
    className={[base,base+"--mode-"+mode,base+"--"+mode,base+"--size-"+size,base+"--"+size,children!=null && base+"--custom-items",compact && base+"--collapsed",className].filter(Boolean).join(" ")}
    onKeyDown={e=>{onKeyDown?.(e);if(e.defaultPrevented || disabled || (e.nativeEvent.isComposing || e.nativeEvent.keyCode===229) ||
      !(e.target as HTMLElement).matches("[data-nav-item]"))return;
      if(mode==="vertical" && e.key===backward && focusKey!=null){
        const parent=tree.ancestors(focusKey).at(-1);if(parent){e.preventDefault();expand(parent,false);elements.current.get(parent.key)?.focus();}return;
      }
      move(e,[...e.currentTarget.querySelectorAll<HTMLElement>(selector)].filter(el=>el.closest("nav")===e.currentTarget),
        mode==="horizontal" ? forward : "ArrowDown",mode==="horizontal" ? backward : "ArrowUp");
    }}><ul role={mode==="horizontal" ? "menubar" : "menu"} className={base+"__list"}>{children}{tree.roots.map(node=>render(node))}</ul>{canOverflow && <div ref={measure} className={base+"__measure"} {...inertAttribute} aria-hidden="true">
      {[...source.roots,more].map(node=>render(node,false,true))}</div>}</nav></ItemContext.Provider>;
});

export const NavMenu=Object.assign(withPropsDefaults<NavMenuProps,NavMenuExpose>(NavMenuRoot,navMenuProps),{Item:NavMenuItem});
