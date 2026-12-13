import { openTriggerTargetProp } from "../_components/picker-field/open-trigger";
import { fieldEditModeProp } from "../_components/field-edit-mode";
import { fieldStatusProp, fieldVariantProp, fieldVariants } from "../field-decorator/props";
import { popupContainerProp } from "../_utils/popup-container-prop";
import type { TreeSelectProps } from "./TreeSelect";

export const treeSelectVariants = fieldVariants;
export type TreeSelectVariant = (typeof treeSelectVariants)[number];

const inherited = {type: Boolean, default: undefined} as const;
const valueTypes = [String, Number, Array, Object] as const;

export const treeSelectProps = {
  value: valueTypes,
  defaultValue: valueTypes,
  placeholder: String,
  open: inherited,
  defaultOpen: Boolean,
  beforeCommit: Function,
  popupContainer: popupContainerProp,
  disabled: inherited,
  readOnly: inherited,
  loading: Boolean,
  loadingMode: {type: String, default: "default", validator: (value: string) => value === "default" || value === "line"},
  size: String,
  variant: {...fieldVariantProp, default: undefined},
  status: fieldStatusProp,
  error: inherited,
  maxTagCount: Number,
  emptyValue: {default: undefined},
  emptyValues: Array,
  emptyText: String,
  inputValue: String,
  defaultInputValue: {type: String, default: ""},
  retainInputValue: Boolean,
  caseSensitive: {type: Boolean, default: false},
  disableFilter: Boolean,
  filterTreeNode: Function,
  loadMore: Function,
  fallbackOption: {type: [Boolean, Function], default: true},
  data: {type: [Array, Function], default: () => []},
  treeProps: Object,
  triggerProps: Object,
  openTriggerTarget: openTriggerTargetProp,
  dropdownStyle: Object,
  dropdownClassName: [String, Array],
  scrollbar: {type: [Boolean, Object], default: true},
  showHeaderOnEmpty: Boolean,
  showFooterOnEmpty: Boolean,
  fieldNames: Object,
  multiple: Boolean,
  treeCheckable: Boolean,
  treeCheckStrictly: Boolean,
  treeCheckedStrategy: {type: String, default: "all"},
  selectable: {type: [Boolean, String, Function], default: true},
  labelInValue: Boolean,
  filterable: {type: Boolean, default: (props: Pick<TreeSelectProps, "multiple">) => !!props.multiple},
  searchFields: {type: Array, default: () => ["label"]},
  clearable: Boolean,
  readPretty: inherited,
  needConfirm: inherited,
  editMode: fieldEditModeProp,
} as const satisfies Partial<Record<keyof TreeSelectProps, unknown>>;
