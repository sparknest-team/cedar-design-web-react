export { TreeSelect, TreeSelect as default, TreeSelect as _TreeSelectComponent } from "./TreeSelect";
export type { TreeSelectProps, TreeSelectInstance, TreeSelectInstance as TreeSelectExpose } from "./TreeSelect";
export type { TreeSelectValue, TreeSelectLabelValue } from "./selection";
export type { TreeSelectTreeOptions } from "./TreeSelectPanel";
export type { TreeNodeStatus as TreeSelectNodeStatus } from "../tree/model";
export type TreeSelectReadSlotProps = Parameters<NonNullable<import("./TreeSelect").TreeSelectProps["renderRead"]>>[0];
export { treeSelectProps, treeSelectVariants, type TreeSelectVariant } from "./props";
export type { TreeSelectTriggerOptions, TreeSelectTriggerScope } from "./DirectTreeSelect";

export type TreeSelectEmits = Pick<import("./TreeSelect").TreeSelectProps,
  "onValueChange" | "onChange" | "onKeyDown" | "onInputValueChange" | "onOpenChange" |
  "onBlur" | "onLoadError" | "onSearch" | "onClear">;
export type TreeSelectSlots = Pick<import("./TreeSelect").TreeSelectProps,
  "renderRead" | "renderTrigger" | "renderLoader" | "empty" | "header" | "footer" |
  "renderTreeLabel" | "renderTreeExtra" | "prefix" | "suffix" | "loadingIcon" |
  "renderClearIcon" | "renderArrowIcon" | "renderSearchIcon" | "renderSelected" | "renderLabel">;
