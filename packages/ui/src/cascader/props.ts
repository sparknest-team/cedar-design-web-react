import { openTriggerTargetProp } from "../_components/picker-field/open-trigger";
import { fieldDecoratorProps as fieldAppearance, fieldVariantProp } from "../field-decorator/props";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type { CascaderProps } from "./Cascader";
import type { CascaderPanelProps } from "./CascaderPanel";

export type CascaderEditMode = NonNullable<CascaderProps["editMode"]>;
export type CascaderEmits = Pick<CascaderProps, "onChange" | "onValueChange" | "onOpenChange" |
  "onInputValueChange" | "onSearch" | "onClear" | "onLoadError" | "onFocus" | "onBlur" | "onKeyDown">;
export type CascaderSlots = Pick<CascaderProps, "empty" | "renderRead" | "renderOption" | "renderLabel" | "renderSelected" |
  "prefix" | "suffix" | "renderClearIcon" | "renderArrowIcon" | "loadingIcon" | "renderSearchIcon">;

const inherited = { type: Boolean, default: undefined } as const;
const modelTypes = [String, Number, Object, Array] as const;

export function defaultCascaderValue({ multiple, pathMode }: { multiple?: boolean; pathMode?: boolean } = {}) {
  if (multiple) return [];
  return pathMode ? undefined : "";
}

export const cascaderPanelProps = {
  virtualListProps: Object,
  pathMode: Boolean,
  multiple: Boolean,
  value: modelTypes,
  defaultValue: { type: modelTypes, default: defaultCascaderValue },
  options: { type: Array, default: () => [] },
  expandTrigger: { type: String, default: "click" },
  checkStrictly: Boolean,
  loadMore: Function,
  fieldNames: Object,
  expandChild: Boolean,
} as const satisfies Partial<Record<keyof CascaderPanelProps, unknown>>;

export const cascaderProps = {
  ...cascaderPanelProps,
  options: [Array, Function],
  editMode: fieldEditModeProp,
  openTriggerTarget: openTriggerTargetProp,
  open: inherited,
  defaultOpen: Boolean,
  beforeCommit: Function,
  popupContainer: popupContainerProp,
  placeholder: String,
  autoFitPopupWidth: Boolean,
  unmountOnClose: Boolean,
  triggerProps: Object,
  disabled: inherited,
  readOnly: inherited,
  readPretty: inherited,
  loading: Boolean, loadingMode: fieldAppearance.loadingMode, size: String, variant: {...fieldVariantProp, default: undefined}, error: inherited,
  hint: fieldAppearance.hint, line: {type:Boolean,default:true}, textAlign:String, textColor:String, focusColor:String, blurColor:String,
  emptyText: String,
  emptyValues: Array,
  emptyValue: { default: undefined },
  clearable: Boolean,
  needConfirm: inherited,
  inputValue: String,
  defaultInputValue: { type: String, default: "" },
  filterable: { type: Boolean, default: ({ multiple = false } = {}) => multiple },
  caseSensitive: Boolean,
  searchFields: { type: Array, default: () => ["label"] },
  filterOption: Function,
  formatLabel: Function,
  searchOptionOnlyLabel: Boolean,
  searchDelay: { type: Number, default: 500, validator: (n: number) => Number.isFinite(n) && n >= 0 },
  showTags: { type: Boolean, default: true },
  maxTagCount: { type: Number, default: 0, validator: (n: number) => Number.isInteger(n) && n >= 0 },
  tagNowrap: Boolean,
  separator: { type: String, default: "," },
  fallbackOption: { type: [Boolean, Function], default: true },
} as const satisfies Partial<Record<keyof CascaderProps, unknown>>;
