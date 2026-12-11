import { semanticStatuses, type SemanticStatus } from "../_utils/constant";
import type { TypographyBaseProps, TypographyHeadingLevel, TypographyParagraphSpacing } from "./Typography";

export const typographyProps = {} as const;
export const typographyTextProps = {
  status: {type:String, validator:(value:SemanticStatus)=>semanticStatuses.includes(value)},
  bold:Boolean, mark:{type:[Boolean,Object],default:false}, underline:Boolean, delete:Boolean, code:Boolean, disabled:Boolean,
  editable:Boolean, editing:{type:Boolean,default:undefined}, defaultEditing:Boolean, editText:String,
  copyable:Boolean, copyText:String, copyDelay:{type:Number,default:3000,validator:(n:number)=>Number.isFinite(n) && n>=0 && n<=2147483647},
  ellipsis:{type:[Boolean,Object],default:false}, editTooltipProps:Object, copyTooltipProps:Object,
} as const satisfies Partial<Record<keyof TypographyBaseProps,unknown>>;
export const typographyTitleProps = {...typographyTextProps, heading:{
  type:Number, default:1, validator:(n:TypographyHeadingLevel)=>Number.isInteger(n) && n>=1 && n<=6,
}} as const;
export const typographyParagraphProps = {...typographyTextProps,blockquote:Boolean,spacing:{
  type:String, default:"default", validator:(value:TypographyParagraphSpacing)=>value==="default" || value==="close",
}} as const;

export const typographyEmits = {
  onEditStart:()=>true, onEditEnd:()=>true,
  onEditingChange:(value:boolean)=>typeof value==="boolean",
  onEditTextChange:(value:string)=>typeof value==="string",
  onChange:(value:string)=>typeof value==="string",
  onCopy:(value:string)=>typeof value==="string",
  onEllipsis:(value:boolean)=>typeof value==="boolean",
  onExpand:(value:boolean)=>typeof value==="boolean",
} as const;
export type TypographyEmits = Pick<TypographyBaseProps,keyof typeof typographyEmits>;
export type TypographySlots = Pick<TypographyBaseProps,"children">;
export type TypographyContentSlots = TypographySlots & Pick<TypographyBaseProps,"renderCopyIcon"|"renderCopyTooltip"|"renderExpandNode">;
export type TypographyInstance = HTMLElement;
export type TypographyTextInstance = HTMLSpanElement | HTMLDivElement;
export type TypographyTitleInstance = HTMLHeadingElement;
export type TypographyParagraphInstance = HTMLDivElement | HTMLQuoteElement;
