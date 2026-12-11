import { componentSizeProp } from "../_utils/component-size-prop";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type {NavMenuItemProps} from "./NavMenuItem";
import type {NavMenuProps} from "./NavMenu";
export const navMenuProps = {
  activeItem:[String,Number],defaultActiveItem:{type:[String,Number],default:null},
  responsive:{type:Boolean,default:true},overflowLabel:String,
  options:{type:Array,default:()=>[]},
  value:[String,Number], defaultValue:{type:[String,Number],default:null},
  expandedKeys:Array, defaultExpandedKeys:{type:Array,default:()=>[]}, defaultExpandAll:Boolean,
  autoExpandSelected:{type:Boolean,default:true}, accordion:Boolean,
  mode:{type:String,default:"vertical",validator:(value: unknown) => value === "horizontal" || value === "vertical"}, collapsed:{type:Boolean,default:undefined}, defaultCollapsed:Boolean,
  size:{...componentSizeProp,default:"md"}, disabled:Boolean, fieldNames:Object,
  indent:{type:Number,default:24}, rootIndent:{type:Number,default:12},
  collapsedWidth:{type:Number,default:56}, iconSize:{type:Number,default:20},
  popupContainer: popupContainerProp, popupClass:String,nodeProps:Function,
} as const satisfies Partial<Record<keyof NavMenuProps,unknown>>;

export const navMenuItemProps = {
  name:[String,Number], label:[String,Number,Object,Array,Function], options:navMenuProps.options,
  value:navMenuProps.value, defaultValue:navMenuProps.defaultValue, fieldNames:Object,
  highlight:{type:Boolean,default:undefined}, disabled:{type:Boolean,default:undefined},
  open:{type:Boolean,default:undefined},defaultOpen:Boolean, hideOnSelect:{type:Boolean,default:true},
  unmountOnClose:{type:Boolean,default:false},trigger:{type:[String,Array],default:"click"},
  placement:{type:String,default:"bottom-start"},popupContainer:navMenuProps.popupContainer,popupClass:String,
  popupLayout:{type:String,default:"dropdown"},popupStyle:Object,optionsMode:navMenuProps.mode,
} as const satisfies Partial<Record<keyof NavMenuItemProps,unknown>>;
