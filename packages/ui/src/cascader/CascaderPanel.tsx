"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { isInteractiveAriaRole } from "../_utils/aria-role";
import { isEditable } from "../_utils/is-editable";
import { anchorDirection } from "../trigger/anchor-direction";
import { cascaderPanelProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { useOptionFocus } from "./use-option-focus";
import { forwardRef, useId, useImperativeHandle, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode, Ref } from "react";
import { VirtualList, type ListExpose, type ListVirtualListProps } from "../list/VirtualList";
import Empty from "../empty";
import { Checkbox } from "../checkbox";
import { FormFieldContext } from "../form/context";
import { IconRight } from "@cedar-design/icons-react/icon-right";
import { IconLoading } from "@cedar-design/icons-react/icon-loading";
import { IconCheck } from "@cedar-design/icons-react/icon-check";
import { useI18n } from "../locale/runtime";
import { fieldPresentationDefault } from "../locale/defaults/field-presentation";
import type { CascaderOptionInfo } from "./options";
import { useCascaderPanel, type CascaderPanelStateProps } from "./use-panel";

export type CascaderPanelInstance = HTMLDivElement;

export interface CascaderPanelProps extends CascaderPanelStateProps, Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "children"> {
  ref?: Ref<CascaderPanelInstance>;
  virtualListProps?: ListVirtualListProps<CascaderOptionInfo> & {tabIndex?:number};
  renderOption?: (option: CascaderOptionInfo) => ReactNode;
  expandTrigger?: "click" | "hover";
  empty?: ReactNode;
}

export function optionContent(node: CascaderOptionInfo, renderer?: CascaderPanelProps["renderOption"]) {
  if (renderer) return renderer(node);
  return node.render ? node.render() : node.label;
}

export function ownsOptionClick(event: MouseEvent, option: HTMLElement) {
  for (const target of event.composedPath()) {
    if (target === option) return true;
    const element = target as HTMLElement;
    if (element.nodeType !== 1) continue;
    if (element.matches("button, a[href], input, select, textarea, summary, audio[controls], video[controls]") ||
      isInteractiveAriaRole(element.getAttribute("role")) ||
      (element.hasAttribute("contenteditable") && isEditable(element)) ||
      (element.hasAttribute("tabindex") && element.tabIndex >= 0)) return false;
    if (element.localName === "label" && ((element as HTMLLabelElement).htmlFor ||
      element.querySelector("input, button, select, textarea"))) return false;
  }
  return false;
}

const PanelControl = forwardRef<CascaderPanelInstance, CascaderPanelProps>(function CascaderPanel(props, ref) {
  const { options, value, defaultValue, multiple, pathMode, checkStrictly, expandChild, fieldNames, loadMore,
    onChange, expandTrigger = "click", empty, renderOption: customOption, className, ...attrs } = props;
  const panel = useCascaderPanel({
    options, defaultValue, multiple, pathMode, checkStrictly, expandChild, fieldNames, loadMore,
    onChange, value,
  });
  return <PanelColumns rootRef={ref} {...attrs} {...{ panel, multiple, checkStrictly, loadMore, expandTrigger, empty, renderOption: customOption, className }} />;
});

export const CascaderPanel = withPropsDefaults<CascaderPanelProps, CascaderPanelInstance>(PanelControl, cascaderPanelProps);

type ColumnsProps = Omit<CascaderPanelProps, keyof CascaderPanelStateProps | "ref"> &
  Pick<CascaderPanelProps, "multiple" | "checkStrictly" | "loadMore"> & {
    rootRef?: Ref<CascaderPanelInstance>;
    panel: ReturnType<typeof useCascaderPanel>;
    activateOptionRef?: Ref<(origin: HTMLElement) => boolean>;
  };

export function PanelColumns({rootRef, panel, virtualListProps, activateOptionRef, multiple, checkStrictly, loadMore, expandTrigger = "click", empty, renderOption: customOption, className, ...attrs}: ColumnsProps) {
  const base = useId();
  const { t } = useI18n(fieldPresentationDefault);
  const [active, setActive] = useState<string>();
  const nodes = useRef(new Map<string, HTMLLIElement>());
  const viewports = useRef(new Map<number, ListExpose>());
  const optionFocus = useOptionFocus();
  function expand(node: CascaderOptionInfo, origin: HTMLElement) {
    const alreadyPending = panel.isPending(node.key);
    const request = panel.expand(node);
    if (alreadyPending) return;
    const view = origin.ownerDocument.defaultView;
    void request.catch((error: unknown) => {
      if (typeof view?.reportError === "function") view.reportError(error);
      else console.error(error);
    });
  }
  function focusOption(node: CascaderOptionInfo, origin: HTMLLIElement) {
    optionFocus.request(node.key, origin);
    const viewport = viewports.current.get(node.path.length - 1);
    viewport?.scrollIntoView({index:node.index,align:"auto"});
    const target = nodes.current.get(node.key);
    if (target) optionFocus.complete(node.key, target, panel.canInteract);
  }
  const pending = useRef<{ key: string; origin: HTMLLIElement } | undefined>(undefined);
  useLayoutEffect(() => {
    const move = pending.current;
    if (!move) return;
    const origin = move.origin;
    const child = panel.columns.find(col => col[0]?.parent?.key === move.key)?.find(item => !item.disabled);
    if (origin.isConnected && (origin.getRootNode() as Document | ShadowRoot).activeElement === origin && child) {
      focusOption(child, origin);
    }
    if (child || !panel.isPending(move.key)) pending.current = undefined;
  });
  const all = panel.columns.flat();
  const tabKey = all.find(item => item.key === active && !item.disabled)?.key ??
    panel.columns[0].find(item => !item.disabled && panel.status(item).checked)?.key ??
    panel.columns[0].find(item => !item.disabled)?.key ?? panel.columns[0][0]?.key;

  useImperativeHandle(activateOptionRef, () => origin => {
    if (tabKey === undefined || panel.canInteract?.() === false) return false;
    const node = panel.tree.byKey.get(tabKey);
    if (!node || node.disabled) return false;
    expand(node, origin);
    panel.select(node);
    return true;
  });

  function keyDown(event: KeyboardEvent<HTMLLIElement>, node: CascaderOptionInfo) {
    if (panel.canInteract?.() === false || event.target !== event.currentTarget || event.defaultPrevented || event.nativeEvent.isComposing ||
      event.keyCode === 229 || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const { key } = event;
    if (!["Enter", " ", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) return;
    event.preventDefault();
    optionFocus.cancel();
    const activate = key === "Enter" || key === " ";
    const move = pending.current;
    if (!activate || move?.origin !== event.currentTarget || move.key !== node.key) pending.current = undefined;
    if (key === "ArrowUp" || key === "ArrowDown") {
      const siblings = node.parent?.children ?? panel.columns[0];
      const direction = key === "ArrowDown" ? 1 : -1;
      for (let offset = 1; offset <= siblings.length; offset++) {
        const sibling = siblings[(node.index + offset * direction + siblings.length) % siblings.length];
        if (!sibling.disabled) { focusOption(sibling, event.currentTarget); break; }
      }
      return;
    }
    if (node.disabled) return;
    if (activate) {
      if (key !== " " || !multiple || (loadMore && !node.children && !node.isLeaf)) expand(node, event.currentTarget);
      panel.select(node);
      return;
    }
    const el = event.currentTarget;
    const direction = anchorDirection(el, "ltr");
    if ((key === "ArrowRight") !== (direction === "rtl")) {
      if (!node.isLeaf) {
        pending.current = { key: node.key, origin: el };
        expand(node, event.currentTarget);
      }
    } else if (node.parent) {
      expand(node.parent, el);
      focusOption(node.parent, el);
    }
  }

  // Bring the initial roving tab stop into the window without moving document focus.
  const previousEntry = useRef<{key?:string;virtual:boolean}>({virtual:false});
  useLayoutEffect(() => {
    if (previousEntry.current.key===tabKey && previousEntry.current.virtual===!!virtualListProps) return;
    previousEntry.current={key:tabKey,virtual:!!virtualListProps};
    if (tabKey !== undefined && !nodes.current.has(tabKey)) {
      const node = panel.tree.byKey.get(tabKey);
      if (node) viewports.current.get(node.path.length - 1)?.scrollIntoView({index:node.index, align:"auto"});
    }
  }, [tabKey, virtualListProps, panel.tree.byKey]);

  function renderOption(node: CascaderOptionInfo, level:number, entryKey:string | undefined) {
    const { checked, indeterminate } = panel.status(node);
    const checkbox = multiple && !node.selectionDisabled;
    const role = checkbox ? "menuitemcheckbox" : !multiple && (checkStrictly || node.isLeaf) ? "menuitemradio" : "menuitem";
    const expanded = panel.expanded.has(node.key) && !!panel.columns[level + 1]?.length;
    return <li key={node.key} ref={el => { if (!el) {nodes.current.delete(node.key);return;}
        nodes.current.set(node.key, el);
        optionFocus.complete(node.key, el, panel.canInteract); }}
      role={role} tabIndex={node.key === entryKey ? 0 : -1} title={node.label} data-cascader-key={node.key}
      aria-checked={role === "menuitem" ? undefined : indeterminate ? "mixed" : checked}
      aria-disabled={node.disabled} aria-busy={panel.isPending(node.key) || undefined}
      aria-haspopup={node.isLeaf ? undefined : "menu"} aria-expanded={node.isLeaf ? undefined : expanded}
      aria-controls={expanded ? base + (level + 1) : undefined} className={["c-cascader-option",
        (expanded || active === node.key) && "c-cascader-option-active", checked && "c-cascader-option-selected",
        indeterminate && "c-cascader-option-indeterminate", node.disabled && "c-cascader-option-disabled"].filter(Boolean).join(" ")}
      onKeyDown={event => keyDown(event, node)} onFocus={event => { if (event.target === event.currentTarget) setActive(node.key); }}
      onBlur={() => { pending.current = undefined; }}
      onMouseOver={event => {
        if (expandTrigger !== "hover" || node.disabled || !eventOriginatesWithin(event)) return;
        const previous = event.relatedTarget as Node | null;
        if (previous?.nodeType && event.currentTarget.contains(previous)) return;
        expand(node, event.currentTarget);
      }}
      onClick={event => {
        if (event.defaultPrevented || node.disabled || !ownsOptionClick(event.nativeEvent, event.currentTarget)) return;
        if (expandTrigger === "click" || node.isLeaf || checkStrictly) expand(node, event.currentTarget);
        if (node.isLeaf || checkStrictly) panel.select(node);
      }}>
      {multiple && <span className="c-cascader-option-checkbox" onClick={event => event.stopPropagation()}>
        <FormFieldContext.Provider value={{}}>
          <Checkbox editMode="direct" uninjectGroupContext tabIndex={-1} aria-label={node.label}
            checked={checked} indeterminate={indeterminate} disabled={node.disabled || node.selectionDisabled}
            onChange={() => panel.select(node)} />
        </FormFieldContext.Provider>
      </span>}
      <span className="c-cascader-option-label"><span className="c-cascader-option-label-content">{optionContent(node, customOption)}</span>
        {panel.isPending(node.key) ? <IconLoading aria-hidden="true" className="c-cascader-option-loading-icon" /> :
          !node.isLeaf && <IconRight aria-hidden="true" className="c-cascader-option-expand-icon" />}
      </span>
      {!multiple && checked && <span aria-hidden="true" className="c-cascader-option-check"><IconCheck /></span>}
    </li>;
  }

  return <div ref={rootRef} {...attrs} className={["c-cascader-panel", className].filter(Boolean).join(" ")}>
    {panel.columns.map((column, level) => {
      const entryIndex = column.findIndex(item=>item.key===tabKey);
      function windowEntry(start:number,end:number) {
        if (entryIndex<0 || (entryIndex>=start && entryIndex<end)) return tabKey;
        for (let i=start;i<end;i++) if (!column[i].disabled) return column[i].key;
        return column[start]?.key;
      }
      const menu = {
        role:"menu", id:base + level,
        className:["c-cascader-list", "c-cascader-column-content", multiple && "c-cascader-list-multiple",
          checkStrictly && "c-cascader-list-strictly"].filter(Boolean).join(" "),
        "aria-label":column[0]?.parent?.path.map(item=>item.label).join(" / ") || t("fieldPresentation.search"),
      };
      return <div key={column[0]?.parent?.key ?? level} className="c-cascader-panel-column">
        {!column.length ? empty ?? <Empty/> : virtualListProps ? <div {...menu}>
          <VirtualList tabIndex={multiple ? virtualListProps.tabIndex ?? -1 : -1} data={column} options={{height:"100%",estimatedSize:36,...virtualListProps,itemKey:"key"}}
            contentRole="presentation" ref={handle=>{
              if (handle) viewports.current.set(level,handle); else viewports.current.delete(level);
            }} renderItem={({item,start,end})=>renderOption(item,level,windowEntry(start,end))}/>
        </div> : <ul {...menu}>{column.map(node=>renderOption(node,level,tabKey))}</ul>}
      </div>;
    })}
  </div>;
}
