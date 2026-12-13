import { controlShapes, type ControlShape } from "../_utils/constant";
import { inputProps } from "../input/props";
import { fieldLoadingProps } from "../field-decorator/props";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import type { CSSProperties, ReactNode } from "react";
import type { InputProps } from "../input";
import type { ButtonProps } from "../button";

export interface SearchField { value:string; label:string; placeholder?:string }
export interface SearchResult { modelField?:string; modelValue:string|null; model?:Record<string,unknown>; recentSearches:string[] }
export interface SearchExpose { focus():void; blur():void }
export type SearchInstance = SearchExpose;
export type SearchActionType = "search"|"cancel";
export const searchShapes = controlShapes;
export type SearchShape = ControlShape;
export type SearchEditMode = NonNullable<InputProps["editMode"]>;
export interface SearchProps extends Omit<InputProps,"onSearch"|"onInput"|"onChange"|"onClear"|"renderRead"> {
  fields?:readonly SearchField[];
  modelField?:string;
  defaultField?:string;
  model?:Record<string,unknown>;
  recentSearches?:readonly string[];
  maxSearchHistoryCount?:number;
  selectStyle?:CSSProperties;
  searchButton?:boolean;
  searchIcon?:string;
  buttonText?:string;
  buttonProps?:ButtonProps;
  label?:string;
  renderLabel?:()=>ReactNode;
  renderAction?:()=>ReactNode;
  renderButtonContent?:()=>ReactNode;
  renderButtonIcon?:()=>ReactNode;
  shape?:SearchShape;
  background?:string;
  inputBackground?:string;
  actionType?:SearchActionType;
  actionText?:string;
  showAction?:boolean;
  renderRead?:(scope:{value:string|null;text:string})=>ReactNode;
  onModelFieldChange?:(field:string)=>void;
  onModelChange?:(model:Record<string,unknown>)=>void;
  onValueChange?:(value:string|null)=>void;
  onInput?:(value:string,event:Event)=>void;
  onChange?:(value:string|null,event:Event)=>void;
  onClear?:(event:Event)=>void;
  onCancel?:(event:Event)=>void;
  onSearch?:(result:SearchResult,event:Event)=>void;
}

export type SearchEmits = Pick<SearchProps,"onModelFieldChange"|"onModelChange"|"onValueChange"|"onInput"|"onChange"|
  "onClear"|"onCancel"|"onSearch"|"onFocus"|"onBlur">;
export type SearchSlots = Pick<SearchProps,"prefix"|"suffix"|"renderClearIcon"|"renderRead"|"renderLabel"|
  "renderAction"|"renderButtonContent"|"renderButtonIcon">;

const inheritedBoolean = {type:Boolean,default:undefined} as const;
export const searchProps = {
  value:String,defaultValue:{type:String,default:""},modelField:String,defaultField:String,model:Object,
  fields:{type:Array,default:():SearchField[]=>[]},recentSearches:{type:Array,default:():string[]=>[]},
  maxSearchHistoryCount:{type:Number,default:5},selectStyle:Object,searchButton:Boolean,buttonText:String,
  buttonProps:Object,label:String,shape:{type:String,default:"default",validator:(value:SearchShape)=>searchShapes.includes(value)},background:String,inputBackground:String,
  actionText:String,actionType:{type:String,default:"cancel"},showAction:Boolean,searchIcon:{type:String,default:"search"},
  ...fieldLoadingProps, variant:{...inputProps.variant,default:"outline"},clearable:inputProps.clearable,modelModifiers:inputProps.modelModifiers,
  editMode: fieldEditModeProp,readPretty:inheritedBoolean,disabled:inheritedBoolean,readOnly:inheritedBoolean,error:inheritedBoolean,
  emptyValues:Array,emptyText:String,emptyValue:{default:undefined},ariaLabel:String,type:inputProps.type,
  placeholder:String,maxLength:inputProps.maxLength,autoFocus:Boolean,enterKeyHint:String,size:inputProps.size,status:inputProps.status,
} as const satisfies Partial<Record<keyof SearchProps,unknown>>;

type ResolvedSearchKey = {
  [K in keyof typeof searchProps]: (typeof searchProps)[K] extends BooleanConstructor ? K :
    (typeof searchProps)[K] extends { readonly default: infer Default } ? undefined extends Default ? never : K : never;
}[keyof typeof searchProps];

export type SearchResolvedProps = SearchProps & {
  [K in ResolvedSearchKey]-?: Exclude<SearchProps[K], undefined>;
};
