import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type {TransferProps} from "./Transfer";
const inherited={type:Boolean,default:undefined} as const;
export const transferProps={
  editMode: fieldEditModeProp,readPretty:inherited,emptyText:String,emptyValues:Array,clearable:Boolean,emptyValue:{default:undefined},
  open:inherited,defaultOpen:Boolean,beforeCommit:Function,popupContainer: popupContainerProp,openTriggerTarget:String,placeholder:String,
  data:[Array,Function],value:Array,defaultValue:{type:Array,default:()=>[]},disabled:inherited,readOnly:inherited,
  showSelected:{type:Boolean,default:true},showSelectAll:{type:Boolean,default:true},showSearch:Boolean,
  sourceFilterable:Boolean,targetFilterable:Boolean,sourceFilterPlaceholder:String,targetFilterPlaceholder:String,
  filter:Function,sourceSearchProps:Object,targetSearchProps:Object,virtualScroll:Boolean,targetDraggable:Boolean,targetActions:{type:Array,default:()=>[]},targetOperation:{type:String,default:"remove"},clearText:String,sourceTitle:String,targetTitle:String,
  title:{type:Array,default:()=>["全选","已选"]},
} as const satisfies Partial<Record<keyof TransferProps,unknown>>;
