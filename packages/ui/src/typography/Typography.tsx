"use client";
import { inertAttribute } from "../_utils/inert";
import { forwardRef, useCallback, useRef, useState, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { typographyProps, typographyTextProps, typographyTitleProps, typographyParagraphProps } from "./props";
import { Tooltip } from "../tooltip";
import { Popover } from "../popover";
import { useI18n } from "../locale/runtime";
import { typographyDefault } from "../locale/defaults/typography";
import { useMeasurement, type TypographyEllipsisConfig } from "./measurement";
import type { SemanticStatus } from "../_utils/constant";
import { EditOperation, type EditProps } from "./EditOperation";
import { CopyOperation, type CopyProps } from "./CopyOperation";

export type TypographyHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type TypographyParagraphSpacing = "default" | "close";
export interface TypographyProps extends HTMLAttributes<HTMLElement> {ref?:Ref<HTMLElement>}
export interface TypographyBaseProps extends Omit<TypographyProps,"onCopy"|"onChange">, CopyProps, EditProps {
  ellipsis?: boolean | TypographyEllipsisConfig;
  onEllipsis?: (clipped:boolean) => void;
  onExpand?: (expanded:boolean) => void;
  renderExpandNode?: (scope:{expanded:boolean}) => ReactNode;
  status?: SemanticStatus;
  disabled?: boolean;
  bold?: boolean;
  underline?: boolean;
  delete?: boolean;
  code?: boolean;
  mark?: boolean | {color:string};
}
export type TypographyTextProps = TypographyBaseProps;
export interface TypographyTitleProps extends TypographyBaseProps {heading?:TypographyHeadingLevel}
export interface TypographyParagraphProps extends TypographyBaseProps {blockquote?:boolean; spacing?:TypographyParagraphSpacing}

type ContentElement = "span" | "div" | "blockquote" | `h${TypographyHeadingLevel}`;
function Content({as:Element,status,disabled,bold,underline,delete:deleted,code,mark,className,children,elementRef,
  ellipsis,onEllipsis,onExpand,renderExpandNode,editable,editing,defaultEditing=false,editText,editTooltipProps,onEditingChange,onEditStart,onEditEnd,onEditTextChange,onChange,
  copyable,copyText,copyDelay,copyTooltipProps,renderCopyIcon,renderCopyTooltip,onCopy,...attrs}:TypographyBaseProps & {as:ContentElement; elementRef: Ref<HTMLElement>}) {
  const content = useRef<HTMLSpanElement>(null);
  const [sourceNode,setSourceNode] = useState<HTMLSpanElement|null>(null);
  const attachContent = useCallback((node:HTMLSpanElement|null)=>{
    content.current=node;
    setSourceNode(node);
  },[]);
  const [localEditing,setLocalEditing] = useState(defaultEditing);
  const active = Boolean(editable && (editing ?? localEditing));
  const {t} = useI18n(typographyDefault);
  const actions = useRef<HTMLSpanElement>(null);
  const [expanded,setExpanded] = useState(false);
  const config = typeof ellipsis === "object" ? ellipsis : {};
  const measured = useMeasurement(sourceNode,actions,config,Boolean(ellipsis && !active && !expanded),onEllipsis);
  const clipped = !!ellipsis && measured.clipped && !expanded && !active;
  const concealed = active || (clipped && !config.css);
  const tip = config.showTooltip;
  const showTip = clipped && tip;
  function format(value:ReactNode) {
    let formatted:ReactNode = value;
    if (bold) formatted = <b>{formatted}</b>;
    if (underline) formatted = <u>{formatted}</u>;
    if (deleted) formatted = <del>{formatted}</del>;
    if (code) formatted = <code>{formatted}</code>;
    if (mark) formatted = <mark style={typeof mark==="object" ? {backgroundColor:mark.color} : undefined}>{formatted}</mark>;
    return formatted;
  }
  const preview = <span tabIndex={tip ? 0 : undefined}>{format(measured.prefix)}</span>;
  const measuredPreview = !tip ? preview : typeof tip === "object" && tip.type === "popover" ?
    <Popover trigger={["hover","focus"]} {...tip.props} content={measured.text}>{preview}</Popover> :
    <Tooltip {...(typeof tip === "object" ? tip.props : {})} content={measured.text}>{preview}</Tooltip>;
  return <Element title={clipped && !tip ? measured.text : undefined} {...attrs} ref={elementRef as Ref<HTMLDivElement & HTMLHeadingElement & HTMLQuoteElement & HTMLSpanElement>}
    className={["c-typography",status && "c-typography-"+status,disabled && "c-typography-disabled",className].filter(Boolean).join(" ")}>
    <span ref={attachContent} tabIndex={showTip && config.css ? 0 : undefined} aria-hidden={concealed || undefined} {...(concealed && inertAttribute)}
      style={concealed ? {position:"fixed",top:-100000,left:-100000,pointerEvents:"none"} : config.css ? {display:"-webkit-box",WebkitLineClamp:config.rows && Number.isSafeInteger(config.rows) && config.rows>0 ? config.rows : 1,WebkitBoxOrient:"vertical",overflow:"hidden"} : undefined}>{format(children)}</span>
    {clipped && !config.css && <>{measuredPreview}{config.ellipsisStr ?? "..."}</>}
    {!active && !config.css && config.suffix}
    {showTip && config.css && sourceNode && (typeof tip === "object" && tip.type === "popover" ?
      <Popover trigger={["hover","focus"]} {...tip.props} reference={sourceNode} content={measured.text}/> :
      <Tooltip {...(typeof tip === "object" ? tip.props : {})} reference={sourceNode} content={measured.text}/>)}
    <span ref={actions}>
    {editable && <EditOperation source={content} active={active} disabled={disabled}
      label={attrs["aria-label"]} labelledBy={attrs["aria-labelledby"]} describedBy={attrs["aria-describedby"]}
      request={next=>{if (editing===undefined) setLocalEditing(next);onEditingChange?.(next);}}
      {...{editText,editTooltipProps,onEditStart,onEditEnd,onEditTextChange,onChange}}/>}
    {!active && copyable && <CopyOperation key={String(disabled)+":"+String(copyDelay)} disabled={disabled} readText={()=>copyText ?? content.current?.innerText ?? content.current?.textContent ?? ""}
      {...{copyDelay,copyTooltipProps,renderCopyIcon,renderCopyTooltip,onCopy}}/>}
    {config.expandable && !config.css && !active && <button type="button" data-expand-operation="" hidden={!clipped && !expanded}
      className="c-typography-operation-expand" disabled={disabled} aria-expanded={expanded}
      onClick={event=>{event.stopPropagation();setExpanded(!expanded);onExpand?.(!expanded);}}>
      {renderExpandNode?.({expanded}) ?? t(expanded ? "typography.collapse" : "typography.expand")}
    </button>}
    </span>
  </Element>;
}
const Text = forwardRef<HTMLElement, TypographyTextProps>(function Text(props, ref) {
  return <Content {...props} elementRef={ref} as={props.ellipsis ? "div" : "span"}/>;
});
const Title = forwardRef<HTMLElement, TypographyTitleProps>(function Title({heading=1,className,...props}, ref) {
  const level = [1,2,3,4,5,6].includes(heading) ? heading : 1;
  return <Content {...props} elementRef={ref} as={`h${level}`} className={[!(typeof props.ellipsis==="object" && (props.ellipsis.rows ?? 1)>1) && "c-typography-title--break-word",className].filter(Boolean).join(" ")}/>;
});
const Paragraph = forwardRef<HTMLElement, TypographyParagraphProps>(function Paragraph({blockquote,spacing,className,...props}, ref) {
  return <Content {...props} elementRef={ref} as={blockquote ? "blockquote" : "div"}
    className={[spacing==="close" && "c-typography-spacing-close",className].filter(Boolean).join(" ")}/>;
});
const Article = forwardRef<HTMLElement, TypographyProps>(function Article({className,...props}, ref) {
  return <article {...props} ref={ref} className={["c-typography",className].filter(Boolean).join(" ")}/>;
});
export const TypographyText = withPropsDefaults<TypographyTextProps, HTMLElement>(Text, typographyTextProps);
export const TypographyTitle = withPropsDefaults<TypographyTitleProps, HTMLElement>(Title, typographyTitleProps);
export const TypographyParagraph = withPropsDefaults<TypographyParagraphProps, HTMLElement>(Paragraph, typographyParagraphProps);
export const Typography = Object.assign(withPropsDefaults<TypographyProps, HTMLElement>(Article, typographyProps), {
  Text: TypographyText,
  Title: TypographyTitle,
  Paragraph: TypographyParagraph,
});
