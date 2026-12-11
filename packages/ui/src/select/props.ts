import { componentSizeProp } from "../_utils/component-size-prop";
import { openTriggerTargetProp } from "../_components/picker-field/open-trigger";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type { SelectProps } from "./Select";
import { fieldDecoratorProps, fieldLoadingProps, fieldVariantProp } from "../field-decorator/props";

export type SelectEditMode = NonNullable<SelectProps["editMode"]>;
export type SelectEmits = Pick<SelectProps,"onChange"|"onValueChange"|"onOpenChange"|"onInputValueChange"|
  "onSearch"|"onLoadError"|"onClear"|"onRemove"|"onExceedLimit"|"onFocus"|"onBlur"|"onKeyDown"|
  "onDropdownScroll"|"onDropdownReachBottom">;
export type SelectSlots = Pick<SelectProps,"children"|"renderOption"|"renderLabel"|"renderRead"|"prefix"|"suffix"|
  "header"|"footer"|"renderTrigger" | "loadingIcon" | "renderSelected" | "renderClearIcon" | "renderEmpty"|"renderArrowIcon"|"renderSearchIcon">;
export type OptionInstance = HTMLLIElement;
export type OptgroupInstance = HTMLLIElement;

const inheritedBoolean = {type:Boolean,default:undefined} as const;
const nonnegativeCount = (n:number)=>Number.isInteger(n) && n>=0;

export const selectProps = {
  ...fieldLoadingProps, openTriggerTarget: openTriggerTargetProp,needConfirm:inheritedBoolean,caseSensitive:Boolean,
  searchFields:{type:Array,default:()=>["label"]},showTags:{type:Boolean,default:true},separator:{type:String,default:","},
  textAlign:String,editMode: fieldEditModeProp,readPretty:inheritedBoolean,emptyValues:Array,emptyText:String,beforeCommit:Function,
  readOnly:inheritedBoolean,hint:fieldDecoratorProps.hint,line:fieldDecoratorProps.line,textColor:String,focusColor:String,blurColor:String,
  autoFitPopupWidth:{type:Boolean,default:true},multiple:Boolean,value:[String,Number,Boolean,Object,Array],
  defaultValue:{type:[String,Number,Boolean,Object,Array],default:({multiple=false}={})=>multiple ? [] : ""},
  inputValue:String,defaultInputValue:{type:String,default:""},size:componentSizeProp,variant:fieldVariantProp,placeholder:String,
  disabled:inheritedBoolean,error:inheritedBoolean,emptyValue:{default:undefined},clearable:{type:Boolean,default:true},
  filterable:{type:[Boolean,Object],default:({multiple=false}={})=>multiple},creatable:Boolean,
  maxTagCount:{type:Number,default:0,validator:nonnegativeCount},popupContainer: popupContainerProp,
  defaultActiveFirstOption:{type:Boolean,default:true},open:inheritedBoolean,defaultOpen:Boolean,unmountOnClose:Boolean,
  filterOption:{type:[Boolean,Function],default:undefined},options:[Array,Function],virtualListProps:Object,triggerProps:Object,
  formatLabel:Function,fallbackOption:{type:[Boolean,Function],default:true},showExtraOptions:{type:Boolean,default:true},
  searchDelay:{type:Number,default:500,validator:(n:number)=>Number.isFinite(n) && n>=0},
  limit:{type:Number,default:0,validator:nonnegativeCount},fieldNames:Object,scrollbar:{type:[Boolean,Object],default:true},showHeaderOnEmpty:Boolean,
  showFooterOnEmpty:Boolean,tagNowrap:Boolean,
} as const satisfies Partial<Record<keyof SelectProps,unknown>>;
