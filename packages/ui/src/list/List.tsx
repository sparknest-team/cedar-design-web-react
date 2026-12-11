"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, useRef, useImperativeHandle, Fragment, isValidElement, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { positiveLength } from "../_utils/size-length";
import { Scrollbar, type ListScrollbarProps } from "../scrollbar/Scrollbar";
import { VirtualList, type ListExpose, type ListVirtualListProps } from "./VirtualList";
import { Empty } from "../empty";
import { Loading } from "../loading";
import { createNamespace } from "@cedar-design/shared-react";
import { useConfig } from "../config-provider/context";
export type ListSize = "sm" | "md" | "lg";
export interface ListProps<T = unknown> extends Omit<HTMLAttributes<HTMLDivElement>,"onScroll"> {
  ref?:Ref<ListExpose>;
  scrollbar?:boolean|ListScrollbarProps;
  virtualListProps?:ListVirtualListProps<T>;
  data?: readonly T[];
  renderItem?: (scope:{item:T;index:number})=>ReactNode;
  header?:ReactNode;
  footer?:ReactNode;
  empty?:ReactNode;
  size?:ListSize;
  bordered?:boolean;
  split?:boolean;
  loading?:boolean;
  maxHeight?:number|string;
  onScroll?:(event:Event)=>void;
}
export interface ListItemProps extends Omit<HTMLAttributes<HTMLDivElement>,"prefix"> {
  prefix?:ReactNode;
  suffix?:ReactNode;
  ref?:Ref<HTMLDivElement>;
}
export const listProps = {
  data:Array, size:{type:String,default:"md",validator:(size:string)=>["sm","md","lg"].includes(size)},
  bordered:{type:Boolean,default:true}, split:{type:Boolean,default:true}, loading:Boolean,
  maxHeight:{type:[Number,String],default:0}, virtualListProps:Object, scrollbar:{type:[Boolean,Object],default:true},
} as const;
const ListItemControl = forwardRef<HTMLDivElement, ListItemProps>(function ListItem({prefix,suffix,className,children,...attrs}, ref) {
  const { n } = createNamespace("list-item", useConfig().prefixCls);
  return <div role="listitem" {...attrs} ref={ref} className={[n(),className].filter(Boolean).join(" ")}>
    {prefix!=null && <div className={n("prefix")}>{prefix}</div>}
    <div className={n("main")}>{children}</div>
    {suffix!=null && <div className={n("suffix")}>{suffix}</div>}
  </div>;
});
export const ListItem = withPropsDefaults<ListItemProps, HTMLDivElement>(ListItemControl, {prefix: Object, suffix: Object});
function ListRoot<T>({data,renderItem,header,footer,empty,size="md",bordered=true,split=true,loading=false,
  virtualListProps,scrollbar=true,maxHeight,onScroll,className,children,...attrs}:Omit<ListProps<T>, "ref">, ref: Ref<ListExpose>) {
  const config=useConfig();
  const { n } = createNamespace("list", config.prefixCls);
  const height=positiveLength(maxHeight,"");
  const virtual=useRef<ListExpose>(null);
  useImperativeHandle(ref,()=>({scrollIntoView:options=>virtual.current?.scrollIntoView(options)}),[]);
  const virtualMode=!!virtualListProps && children==null;
  const viewportKind = virtualMode ? "virtual" : scrollbar ? "scrollbar" : "native";
  const active = useRef(false);
  const position = useRef<{ element: HTMLElement; top: number; left: number; kind: typeof viewportKind } | null>(null);
  useLayoutEffect(() => {
    active.current = true;
    const saved = position.current;
    if (saved?.kind === viewportKind && saved.element.isConnected) {
      saved.element.scrollTop = saved.top;
      saved.element.scrollLeft = saved.left;
    } else {
      position.current = null;
    }
    return () => { active.current = false; };
  }, [viewportKind]);
  function handleViewportScroll(event: Event) {
    if (!active.current) return;
    const element = event.target as HTMLElement | null;
    if (element?.isConnected) {
      position.current = { element, top: element.scrollTop, left: element.scrollLeft, kind: viewportKind };
    }
    onScroll?.(event);
  }
  const content=virtualMode && data?.length ? undefined : children ?? (data?.length ? data.map((item,index)=>{
    const row=renderItem?.({item,index});
    return isValidElement(row) && row.key!=null ? row : <Fragment key={index}>{row}</Fragment>;
  }) : !loading && <div className={n("empty")}>{empty ?? config.renderEmpty?.({component:"list"}) ?? <Empty/>}</div>);
  const body=<>
        {header!=null && <div className={n("header")}>{header}</div>}
        {virtualMode && data?.length ? <VirtualList ref={virtual} data={data} renderItem={renderItem} onScroll={onScroll}
          options={{...virtualListProps,height:virtualListProps.height ?? (height || undefined)}}/> :
          <div role="list" className={n("content")}>{content}</div>}
        {footer!=null && <div className={n("footer")}>{footer}</div>}
  </>;
  return <div {...attrs} aria-busy={loading || attrs["aria-busy"] || false}
    className={[n(),n("--"+size),bordered && n("--bordered"),split && n("--split"),className].filter(Boolean).join(" ")}>
    <Loading loading={loading} className={n("loading")}>
      {!virtualMode && scrollbar ? <Scrollbar {...(typeof scrollbar==="object"?scrollbar:{})} className={n("viewport")} style={{maxHeight:height||undefined}} onScroll={handleViewportScroll}>
        {body}
      </Scrollbar> :
      <div className={n("viewport")} style={!virtualMode && height ? {maxHeight:height,overflowY:"auto"} : undefined} onScroll={virtualMode ? undefined : event=>handleViewportScroll(event.nativeEvent)}>
        {body}
      </div>}
    </Loading>
  </div>;
}
const ListControl = withPropsDefaults<ListProps, ListExpose>(forwardRef(ListRoot), listProps);
type GenericList = <T = unknown>(props: ListProps<T>) => ReturnType<typeof ListRoot<T>>;
export const List = Object.assign(ListControl as GenericList & Pick<typeof ListControl, "setPropsDefaults">, {Item: ListItem});
