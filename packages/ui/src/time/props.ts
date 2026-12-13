import { componentSizeProp } from "../_utils/component-size-prop";
import { openTriggerTargetProp } from "../_components/picker-field/open-trigger";
import { fieldDecoratorProps as fieldAppearance, fieldVariantProp } from "../field-decorator/props";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type {TimeProps,TimeRangeProps} from "./TimeField";

const constraints={format:String,use12Hours:Boolean,step:Object,min:String,max:String,disabledHours:Function,
  disabledMinutes:Function,disabledSeconds:Function,hideDisabledOptions:Boolean,disableConfirm:Boolean} as const;
const grouping={type:String,default:"part"} as const;
const panel={...constraints,value:Array,defaultValue:Array,disabled:Boolean,readOnly:Boolean,showNextDay:Boolean} as const;
export const timeRangePickerProps={...panel,rangeGrouping:grouping} as const;
export const timePickerProps={...panel,type:{type:String,default:"time"},value:[String,Number,Date,Array],defaultValue:[String,Number,Date,Array]} as const;
const inherited={type:Boolean,default:undefined} as const;
export const timeProps={...constraints,editMode: fieldEditModeProp,beforeCommit:Function,value:[String,Number,Date],defaultValue:[String,Number,Date],emptyValue:{default:undefined},
  open:inherited,defaultOpen:Boolean,clearable:{type:Boolean,default:true},inputEditable:{type:Boolean,default:true},openTriggerTarget: openTriggerTargetProp,
  disabled:inherited,readOnly:inherited,size:{...componentSizeProp,default:undefined},variant:{...fieldVariantProp,default:undefined},status:fieldAppearance.status,placeholder:String,timePickerProps:Object,
  popupProps:Object,popupContainer: popupContainerProp,hint:Boolean,error:inherited,
  loading:Boolean,loadingMode: fieldAppearance.loadingMode,readPretty:inherited,emptyText:String,emptyValues:Array} as const satisfies Partial<Record<keyof TimeProps,unknown>>;
const {timePickerProps:_singlePanel,...commonField}=timeProps;
export const timeRangeProps={...commonField,rangeGrouping:grouping,timeRangePickerProps:Object,value:Array,defaultValue:Array,placeholder:[String,Array],
  separator:{type:String,default:" ~ "},showNextDay:Boolean} as const satisfies Partial<Record<keyof TimeRangeProps,unknown>>;
