"use client";
import { resolvePropsDefaults, updatePropsDefaults, withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, Children, Fragment, isValidElement, useId, useImperativeHandle, useRef, type CSSProperties, type HTMLAttributes, type Key, type ReactNode, type Ref } from "react";
import { componentSizes, type ComponentSize } from "../_utils/constant";
import { useConfig } from "../config-provider/context";
import type { ResponsiveValue } from "../grid/types";
import { breakpoints, type Breakpoint } from "../row/context";
import { useViewportWidth } from "../row/viewport";

const layouts = ["horizontal", "vertical", "inline-horizontal", "inline-vertical", "inline-auto"] as const;
export type DescriptionsLayout = (typeof layouts)[number];
type Content = ReactNode | (() => ReactNode);
type Align = "left" | "right" | "center";
export type DescriptionsAlign = Align | {label?: Align; value?: Align};
export interface DescriptionsData { label: Content; value: Content; span?: number }
export interface DescriptionsSlotProps { index: number; data: DescriptionsData }
export interface DescriptionsSlots {
  children?: ReactNode;
  title?: ReactNode;
  renderLabel?: (scope: DescriptionsSlotProps & {label: Content}) => ReactNode;
  renderValue?: (scope: DescriptionsSlotProps & {value: Content}) => ReactNode;
}
export interface DescriptionsItemSlots { label?: Content; children?: ReactNode }
export interface DescriptionsItemProps extends DescriptionsItemSlots { span?: number }
export type DescriptionsInstance = HTMLDivElement;
export type DescriptionsItemInstance = null;
export interface DescriptionsProps extends Omit<HTMLAttributes<HTMLDivElement>, "title">, DescriptionsSlots {
  ref?: Ref<DescriptionsInstance>;
  data?: readonly DescriptionsData[];
  column?: number | ResponsiveValue;
  layout?: DescriptionsLayout;
  align?: DescriptionsAlign;
  size?: ComponentSize;
  bordered?: boolean;
  labelStyle?: CSSProperties;
  valueStyle?: CSSProperties;
  tableLayout?: "auto" | "fixed";
  ariaLabel?: string;
}
function positive(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}
export const descriptionsProps = {
  data: {type: Array, default: () => [], validator: (items: DescriptionsData[]) => items.every(item => item && (item.span === undefined || positive(item.span)))},
  column: {type: [Number,Object], default: 3, validator: (value: unknown) => positive(value) ||
    (value !== null && typeof value === "object" && !Array.isArray(value) && Object.entries(value).every(([k,v])=>Object.hasOwn(breakpoints,k) && (v === undefined || positive(v))))},
  title: String, layout: {type: String, default: "horizontal", validator: (value: DescriptionsLayout) => layouts.includes(value)},
  align: {type: [String,Object], default: "left"}, size: {type:String,validator:(value:ComponentSize)=>componentSizes.includes(value)},
  bordered: Boolean, labelStyle: Object, valueStyle: Object, tableLayout: {type:String,default:"auto",validator:(v:string)=>["auto","fixed"].includes(v)}, ariaLabel: String,
} as const;
export const descriptionsItemProps = {span: {type:Number,default:1,validator:positive}, label:String} as const;
let itemDefaults: Partial<DescriptionsItemProps> = {};
export const DescriptionsItem = Object.assign(
  function DescriptionsItem({children}: DescriptionsItemProps) { return <>{children}</>; },
  {setPropsDefaults(next: Partial<DescriptionsItemProps>) {
    itemDefaults = updatePropsDefaults(itemDefaults, next, descriptionsItemProps);
  }},
);

interface Cell {label:ReactNode; value:ReactNode; span:number; key:Key}
const render = (content: Content) => typeof content === "function" ? content() : content;
function childCells(children:ReactNode, prefix = ""): Cell[] {
  return Children.toArray(children).flatMap((node, i) => {
    if (!isValidElement<DescriptionsItemProps>(node)) return [];
    const key = prefix + (node.key ?? i);
    if (node.type === Fragment) return childCells(node.props.children, key + "/");
    const props = node.type === DescriptionsItem ? resolvePropsDefaults(node.props, itemDefaults) : node.props;
    return [{key, label:render(props.label), value:node, span:props.span ?? 1}];
  });
}
function group(cells:Cell[], columns:number, auto:boolean) {
  const rows:Cell[][]=[];
  let row:Cell[]=[];
  let used=0;
  function finish() {
    if (!row.length) return;
    if (!auto) row[row.length-1]!.span += columns-used;
    rows.push(row);
    row=[];
    used=0;
  }
  for (const cell of cells) {
    const span=Math.min(positive(cell.span) ? cell.span : 1, columns);
    if (!auto && used+span>columns) finish();
    row.push({...cell,span});
    used+=span;
  }
  finish();
  return rows;
}

const points=(Object.keys(breakpoints) as Breakpoint[]).reverse();
const View = forwardRef<DescriptionsInstance, DescriptionsProps>(function Descriptions({children, data=[], column=3, title, layout="horizontal", align="left", size, bordered,
  labelStyle,valueStyle,tableLayout,ariaLabel,renderLabel,renderValue,className,
  "aria-label":nativeLabel,"aria-labelledby":labelledBy,...attrs}, ref) {
  const id=useId();
  const config=useConfig();
  const prefix=(config.prefixCls ?? "c")+"-descriptions";
  const root = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => root.current!, []);
  const width=useViewportWidth(typeof column==="object" && column!==null, root);
  const point=typeof column==="object" && column && points.find(p=>breakpoints[p]<=width && column[p]!==undefined);
  const columns=typeof column==="number" ? column : point ? column[point] : 3;
  const cells=children!=null ? childCells(children) : data.map((item,index)=>({
    key:index, span:item.span ?? 1,
    label:renderLabel?.({index,data:item,label:item.label}) ?? render(item.label),
    value:renderValue?.({index,data:item,value:item.value}) ?? render(item.value),
  }));
  const rows=group(cells,positive(columns) ? columns : 3,layout==="inline-auto");
  const labelCSS={textAlign:typeof align==="string" ? align : align.label ?? "left",...labelStyle};
  const valueCSS={textAlign:typeof align==="string" ? align : align.value ?? "left",...valueStyle};
  const label=nativeLabel ?? ariaLabel;
  const namedTitle=title!=null && typeof title!=="string";
  const labelClass=prefix+"-item-label "+prefix+"-item-label-block";
  const valueClass=prefix+"-item-value "+prefix+"-item-value-block";
  return <div {...attrs} ref={root} className={[prefix,prefix+"-layout-"+layout,prefix+"-size-"+(size ?? config.size ?? "md"),
    bordered && prefix+"-border",tableLayout==="fixed" && prefix+"-table-layout-fixed",className].filter(Boolean).join(" ")}>
    {title!=null && <div className={prefix+"-title"} id={namedTitle ? id : undefined}>{title}</div>}
    <div className={prefix+"-body"}><table className={prefix+"-table"} aria-label={label ?? (!labelledBy && typeof title==="string" ? title : undefined)}
      aria-labelledby={labelledBy ?? (label==null && namedTitle ? id : undefined)}>
      <tbody>{rows.map(row=>{
        const key=row[0]!.key;
        if (layout==="vertical") return <Fragment key={key}>
          <tr className={prefix+"-row"}>{row.map(c=><th key={c.key} className={labelClass} style={labelCSS} scope="col" colSpan={c.span}>{c.label}</th>)}</tr>
          <tr className={prefix+"-row"}>{row.map(c=><td key={c.key} className={valueClass} style={valueCSS} colSpan={c.span}>{c.value}</td>)}</tr>
        </Fragment>;
        return <tr className={prefix+"-row"} key={key}>{row.map(c=>layout==="horizontal" ? <Fragment key={c.key}>
          <th className={labelClass} scope="row" style={labelCSS}>{c.label}</th>
          <td className={valueClass} style={valueCSS} colSpan={2*c.span-1}>{c.value}</td>
        </Fragment> : <td key={c.key} className={prefix+"-item"} colSpan={c.span}>
          <div className={prefix+"-item-label "+prefix+"-item-label-inline"} style={labelCSS}>{c.label}</div>
          <div className={prefix+"-item-value "+prefix+"-item-value-inline"} style={valueCSS}>{c.value}</div>
        </td>)}</tr>;
      })}</tbody>
    </table></div>
  </div>;
});
export const Descriptions=Object.assign(withPropsDefaults<DescriptionsProps, DescriptionsInstance>(View, descriptionsProps),{DescriptionsItem});
