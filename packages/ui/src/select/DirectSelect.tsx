"use client";
import { IconSearch } from "@cedar-design/icons-react/icon-search";
import { IconDown } from "@cedar-design/icons-react/icon-down";
import { FieldClearButton } from "../_components/FieldClearButton";
import { cloneEditorValue, sameEditorSnapshot } from "../_components/clone-editor-value";
import { eventOriginatesWithin } from "../_utils/event-origin";
import { SelectedOptions } from "../_components/SelectedOptions";
import { useSearchComposition } from "../_utils/use-search-composition";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { useConfig } from "../config-provider/context";
import { createNamespace } from "../_utils/constant";
import { forwardRef, useCallback, useContext, useId, useImperativeHandle, useMemo, useRef, useState, type AriaAttributes, type ButtonHTMLAttributes, type CSSProperties,
  type KeyboardEvent, type MouseEvent, type ReactNode, type Ref } from "react";
import { Tag } from "../tag";
import { FieldDecorator } from "../field-decorator";
import type { InputProps } from "../input";
import { InputFeedback } from "../input/InputFeedback";
import { FormFieldContext } from "../form/context";
import { useDecoratedInputGroup } from "../input/context";
import { Trigger, type TriggerProps } from "../trigger";
import { useI18n } from "../locale/runtime";
import { commonDefault } from "../locale/defaults/common";
import { fieldPresentationDefault } from "../locale/defaults/field-presentation";

const directSelectLocale = { ...commonDefault, ...fieldPresentationDefault };
import { SelectMenu, type SelectMenuProps } from "./SelectMenu";
import { useOptionCatalog } from "./declarative";
import { filterOptions, type SelectFilterOption, type OptionInfo, type OptionSearchField,
  type SelectEmptyValue, type SelectFieldNames, type SelectOption, type SelectOptionData, type SelectOptionValue, type SelectValue } from "./options";
import { useSelectionDraft, useSelectionOptions, type CommittedOptionCache, type ExtraOptionProps } from "./useSelectionOptions";
import { chooseOption, clearSelection, removeSelection, retainedSelectionOnClear } from "./selection";
import { useSelectNavigation } from "./useSelectNavigation";
import { useSelectInputKeyDown } from "./use-select-input-key-down";
import { useSelectSource, type SelectOptionsLoader } from "./useSelectSource";

type OwnedTriggerKey = "open" | "defaultOpen" | "disabled" | "onOpenChange";
export type SelectTriggerOptions = Omit<TriggerProps,OwnedTriggerKey> & Partial<Record<OwnedTriggerKey,never>>;
export interface SelectInstance { focus(): void; blur(): void; refresh(): Promise<void> }
export interface DirectSelectProps extends AriaAttributes, ExtraOptionProps, SelectMenuProps,
  Pick<InputProps, "loadingIcon" | "size"|"variant"|"status"|"hint"|"loadingMode"|
    "prefix"|"suffix"|"onFocus"|"onBlur"> {
  openTriggerTarget?:"field"|"icon";
  renderArrowIcon?:(scope:{focus:boolean;menuOpen:boolean})=>ReactNode;
  renderSearchIcon?:()=>ReactNode;
  textAlign?:"left"|"center"|"right";
  children?: ReactNode;
  ref?: Ref<SelectInstance>;
  id?: string;
  name?: string;
  className?: string;
  style?: CSSProperties;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  loading?: boolean;
  clearable?: boolean;
  renderTrigger?: (scope: {
    value: SelectValue;
    text: string;
    open: boolean;
    buttonProps: ButtonHTMLAttributes<HTMLButtonElement> & {ref: Ref<HTMLButtonElement>};
  }) => ReactNode;
  renderSelected?: () => ReactNode;
  renderClearIcon?: InputProps["renderClearIcon"];
  options?: readonly SelectOption[] | SelectOptionsLoader;
  fieldNames?: SelectFieldNames;
  value?: SelectValue;
  defaultValue?: SelectValue;
  open?: boolean;
  defaultOpen?: boolean;
  multiple?: boolean;
  limit?: number;
  showTags?: boolean;
  tagNowrap?: boolean;
  maxTagCount?: number;
  renderLabel?: (data:SelectOptionData) => ReactNode;
  onRemove?: (value:SelectOptionValue | undefined) => void;
  emptyValue?: SelectEmptyValue;
  emptyValues?: readonly unknown[];
  filterable?: boolean | { retainInputValue?: boolean };
  filterOption?: SelectFilterOption;
  caseSensitive?: boolean;
  searchFields?: readonly OptionSearchField[];
  searchDelay?: number;
  inputValue?: string;
  defaultInputValue?: string;
  defaultActiveFirstOption?: boolean;
  unmountOnClose?:boolean;
  autoFitPopupWidth?:boolean;
  popupContainer?: TriggerProps["popupContainer"];
  triggerProps?: Partial<TriggerProps>;
  renderOption?: (option: SelectOptionData) => ReactNode;
  onChange?: (value: SelectValue, event: Event) => void;
  onClear?: (event: Event) => void;
  onExceedLimit?: (value: SelectOptionValue | undefined, event: Event) => void;
  onOpenChange?: (value: boolean) => void;
  onInputValueChange?: (value: string) => void;
  onSearch?: (query: string) => void;
  onLoadError?: (error: unknown) => void;
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
}

export const DirectSelect = forwardRef<SelectInstance, DirectSelectProps>(function DirectSelect(props, ref) {
  return <SelectControl {...props} ref={ref}/>;
});

interface SelectControlProps extends DirectSelectProps {
  committedOptions?:CommittedOptionCache;
  selectionIsLocal?: boolean;
  readSelection?: () => SelectValue;
  escapeToEditor?:boolean;
  editorOpen?: boolean;
  inlineSelection?: boolean;
  menuRef?:Ref<HTMLDivElement>;
  rememberedOptions?:ReadonlyMap<string,OptionInfo>;
  onDraftOptions?:(next:SelectValue,options:ReadonlyMap<string,OptionInfo>)=>void;
  ownerSource?:ReturnType<typeof useSelectSource>;
  onChooseCurrent?:(event:Event)=>void;
}
export const SelectControl = forwardRef<SelectInstance, SelectControlProps>(function SelectControl(props, ref) {
  const { multiple = false, readOnly, filterable = multiple } = props;
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const triggerButton = useRef<HTMLButtonElement>(null);
  const bindTrigger = useCallback((node: HTMLButtonElement | null) => {
    triggerButton.current = node;
    setAnchor(node);
  }, []);
  const disabledByFieldset = useFieldsetDisabled(anchor);
  const disabled = disabledByFieldset || props.disabled;
  const searchable = Boolean(filterable || props.creatable);
  const inline = !!props.inlineSelection && !props.renderTrigger;
  const [localValue,setLocalValue] = useState<SelectValue>(() => props.defaultValue !== undefined ? props.defaultValue : (multiple ? [] : ""));
  const [localOpen,setLocalOpen] = useState(!!props.defaultOpen);
  const [localQuery,setLocalQuery] = useState(props.defaultInputValue ?? "");
  const controlled = props.value !== undefined;
  const value = controlled ? props.value : localValue;
  const { readValue: readDirectValue, stageValue } = useSelectionDraft(value, props.selectionIsLocal ?? !controlled);
  const readValue = props.readSelection ?? readDirectValue;
  const blocked = !!(disabled || readOnly);
  const { open: controlledOpen, onOpenChange } = props;
  const requestedOpen = inline || (controlledOpen ?? localOpen);
  const open = !blocked && requestedOpen;
  const query = props.inputValue ?? localQuery;
  const retainInputValue = typeof filterable === "object" && !!filterable.retainInputValue;
  const wasOpen = useRef(open);
  const opening = useRef<object | undefined>(undefined);
  useLayoutEffect(() => {
    opening.current = open && props.editorOpen !== false ? {} : undefined;
    return () => { opening.current = undefined; };
  }, [open, props.editorOpen]);
  const closeRequest = useRef<symbol | null>(null);
  const localSource = useSelectSource({...props, options:props.ownerSource ? undefined : props.options, open, reference: anchor, disabledByFieldset, disabled: disabled || !anchor});
  const source = props.ownerSource ?? localSource;
  const firstQuery = useRef<string | undefined>(undefined);
  const searchOnOpen = useRef(false);
  const iconOnly = props.openTriggerTarget === "icon";
  useLayoutEffect(() => {
    if (!wasOpen.current || !blocked || !requestedOpen) return;
    if (controlledOpen === undefined) setLocalOpen(false);
    onOpenChange?.(false);
  }, [blocked, controlledOpen, onOpenChange, requestedOpen]);
  useLayoutEffect(() => {
    const next = firstQuery.current;
    firstQuery.current = undefined;
    const closed = wasOpen.current && !open;
    if (wasOpen.current !== open) closeRequest.current = null;
    wasOpen.current = open;
    if (!open) {
      if (closed && query && !retainInputValue) updateQuery("");
      return;
    }
    const pending = searchOnOpen.current && iconOnly;
    searchOnOpen.current = false;
    if (next !== undefined || pending) source.schedule(next ?? query);
  });
  const base = useOptionCatalog(props.children, source.options, props.fieldNames);
  const {catalog:options,keys,values,text} = useSelectionOptions(base,value,query,props,props.rememberedOptions,props.committedOptions);
  const entries = useMemo(() => filterOptions(options.entries,query,props.filterOption ?? !source.remote,props.searchFields,props.caseSensitive),
    [options,query,source.remote,props.filterOption,props.searchFields,props.caseSensitive]);
  const hasSelection = keys.some((key,index) => values[index] !== "" || options.byKey.has(key));
  const listId = "select-listbox-" + useId();
  const [focused,setFocused]=useState(false);
  const [viewport,setViewport] = useState<HTMLDivElement | null>(null);
  const busy = !!props.loading || source.loading;
  const { t, i18nMessage } = useI18n(directSelectLocale);
  useImperativeHandle(ref, () => ({focus:() => (triggerButton.current ?? input.current)?.focus(), blur:() => (triggerButton.current ?? input.current)?.blur(), refresh:async () => {
    await source.refresh(!isFieldsetDisabled());
  }}));
  function isFieldsetDisabled() {
    return fieldsetDisablesControl(triggerButton.current ?? input.current);
  }
  function updateQuery(next: string) {
    if (props.inputValue === undefined) setLocalQuery(next);
    props.onInputValueChange?.(next);
  }
  function changeOpen(next: boolean) {
    if (inline || next === open || blocked || isFieldsetDisabled() || closeRequest.current) return;
    if (!next) {
      const request = Symbol();
      closeRequest.current = request;
      if (controlledOpen !== undefined) {
        // A controlled owner can decline the close. Only suppress the already-dispatched events.
        queueMicrotask(() => {
          if (closeRequest.current === request) closeRequest.current = null;
        });
      }
    }
    if (controlledOpen === undefined) setLocalOpen(next);
    onOpenChange?.(next);
  }
  function publish(next: SelectValue, event: Event) {
    stageValue(next);
    if (!controlled) setLocalValue(next);
    props.onDraftOptions?.(next,options.byKey);
    props.onChange?.(next,event);
  }
  function choose(option: OptionInfo, event: Event) {
    const session = opening.current;
    if (!session || closeRequest.current || props.editorOpen === false || busy || blocked || isFieldsetDisabled() || option.disabled) return;
    const change = chooseOption(readValue(),option,options,multiple,props.limit,props.emptyValues);
    if (change.kind === "limit") props.onExceedLimit?.(option.value,event);
    if (change.kind === "change") publish(change.value,event);
    if (opening.current !== session || isFieldsetDisabled()) return;
    if (!multiple) {
      if (change.kind==="unchanged") props.onChooseCurrent?.(event);
      if (opening.current !== session || isFieldsetDisabled()) return;
      if (retainInputValue) updateQuery(option.label);
      if (opening.current === session) changeOpen(false);
    } else if (query && !retainInputValue) updateQuery("");
  }
  const tags = multiple ? keys.flatMap(key => options.byKey.get(key) ?? []) : [];
  const visibleTags = props.maxTagCount && props.maxTagCount > 0 ? tags.slice(0,props.maxTagCount) : tags;
  function canRemove(option:OptionInfo) {
    return !busy && !disabled && !readOnly && !option.disabled && option.tagProps?.closable !== false && !option.tagProps?.loading;
  }
  const committedRemove = useRef<((key: string, event: Event) => boolean) | null>(null);
  useLayoutEffect(() => {
    committedRemove.current = (key, event) => {
      const option = options.byKey.get(key);
      if (props.editorOpen === false || !option || !keys.includes(key) || !canRemove(option) || isFieldsetDisabled()) return false;
      publish(removeSelection(readValue(), key, options, props.emptyValues), event);
      props.onRemove?.(option.value);
      return true;
    };
    return () => { committedRemove.current = null; };
  });
  const nav = useSelectNavigation({entries,virtual:!!props.virtualListProps,open,selectedKey:keys.at(-1),defaultActiveFirstOption:props.defaultActiveFirstOption,
    reopenOnArrow:!!props.renderTrigger,disabled:disabled || readOnly,loading:busy,listId,viewport,onOpenChange:changeOpen,onChoose:choose});
  function handleMenuKey(event: KeyboardEvent<HTMLElement>) {
    if (props.editorOpen === false || closeRequest.current || isFieldsetDisabled()) return;
    nav.keyDown(event);
  }
  const customSingle = !multiple && props.renderLabel && keys.length ? options.byKey.get(keys[0]!) : undefined;
  const hasCustomSelection = !!props.renderSelected && keys.some(key => options.byKey.has(key));
  const hideSingleSelection = !multiple && searchable && !!query;
  const showSelectionBox = !inline && (hasCustomSelection || !!customSingle || tags.length > 0);
  const inputDisplayValue = multiple || hasCustomSelection || customSingle
    ? query
    : searchable && (open || ((iconOnly || retainInputValue) && query))
      ? query
      : text;
  const searchInput = useSearchComposition(
    inputDisplayValue,
    !!(blocked || !searchable),
    nextQuery => {
      if (blocked || isFieldsetDisabled() || !searchable || nextQuery === query) return;
      if (!open) {
        if (iconOnly) searchOnOpen.current = true;
        else {
          firstQuery.current = nextQuery;
          changeOpen(true);
        }
      }
      updateQuery(nextQuery);
      if (open) source.schedule(nextQuery);
    },
    open && props.editorOpen !== false,
  );
  const onInputKeyDown = useSelectInputKeyDown(open && props.editorOpen !== false, nav.readActiveKey, props.onKeyDown, event => {
    if (!event.defaultPrevented && multiple && !query && event.key === "Backspace" && !event.nativeEvent.isComposing && event.keyCode !== 229) {
      const last = tags.slice().reverse().find(canRemove);
      if (last) { event.preventDefault(); committedRemove.current?.(last.key,event.nativeEvent); }
    }
    if (!((inline || props.escapeToEditor) && event.key==="Escape")) handleMenuKey(event);
  }, searchInput.composing);
  const popupRole = props["aria-haspopup"] ?? "listbox";
  const ownsListbox = popupRole === "listbox" && (props["aria-controls"] === undefined || props["aria-controls"] === listId);
  const explicitActive = props["aria-activedescendant"];
  const activeDescendant = explicitActive === undefined
    ? (ownsListbox && open && !busy ? nav.activeId : undefined)
    : explicitActive;
  function label(option:OptionInfo) {
    return props.renderLabel?.(option.raw) ?? props.formatLabel?.(option.raw) ?? option.label;
  }
  const aria = Object.fromEntries(Object.entries(props).filter(([name]) => name.startsWith("aria-"))) as AriaAttributes;
  const controls = props["aria-controls"] ?? (ownsListbox && open && !busy ? listId : undefined);
  const { prefixCls } = useConfig();
  const { n: sf } = createNamespace("selection-field", prefixCls);
  const { n: sel } = createNamespace("select", prefixCls);
  const { feedbackStatus } = useContext(FormFieldContext);
  const decorated = useDecoratedInputGroup(props);
  const triggerIcon = searchable && open
    ? props.renderSearchIcon?.() ?? <IconSearch aria-hidden="true" />
    : props.renderArrowIcon?.({focus:focused,menuOpen:open}) ?? <IconDown aria-hidden="true" />;
  const suffix=<>
    {!inline && (props.clearable ?? true) && hasSelection && !busy && !disabled && !readOnly &&
      <FieldClearButton label={t("common.clear")} renderIcon={props.renderClearIcon} onClear={clear} />}
    {props.editorOpen === true && open && searchable && query && <FieldClearButton
      label={i18nMessage.fieldPresentation?.clearSearch ?? t("common.clear") + " " + t("fieldPresentation.search")}
      onClear={() => {
        const session = opening.current;
        if (!session || closeRequest.current || searchInput.composing.current || isFieldsetDisabled()) return;
        updateQuery("");
        if (opening.current !== session || isFieldsetDisabled()) return;
        source.schedule("");
        input.current?.focus();
      }} />}
    {!inline && (!busy || props.loadingMode==="line") && <button type="button" data-field-open-trigger=""
      className={open && !searchable ? sf("icon") + " " + sf("icon--open") : sf("icon")} disabled={disabled || readOnly}
      aria-label={props.placeholder || t("common.placeholderSelect")} aria-expanded={open} aria-haspopup={popupRole}
      aria-controls={controls} onMouseDown={event=>event.preventDefault()} onClick={()=>input.current?.focus()}>
      {triggerIcon}
    </button>}
    {props.suffix}
    <InputFeedback status={feedbackStatus} />
  </>;
  const committedClear = useRef<((previous: SelectValue, next: SelectValue, event: Event) => void) | null>(null);
  useLayoutEffect(() => {
    committedClear.current = (previous, next, event) => {
      if ((!inline && props.clearable === false) || props.editorOpen === false ||
          busy || blocked || isFieldsetDisabled() ||
          !sameEditorSnapshot(previous, readValue())) return;
      publish(retainedSelectionOnClear(readValue(), options, multiple, props.emptyValues) ?? next, event);
      updateQuery("");
      props.onClear?.(event);
    };
    return () => { committedClear.current = null; };
  });
  function clear(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (busy || blocked || isFieldsetDisabled()) return;
    const value = readValue();
    const previous = cloneEditorValue(value);
    const next = clearSelection(value, options, multiple, props.emptyValue, props.emptyValues);
    committedClear.current?.(previous, next, event.nativeEvent);
  }
  const dropdownPrefix = `${sel()}-dropdown`;
  const hasHeader = props.header != null && (entries.length > 0 || !!props.showHeaderOnEmpty);
  const hasFooter = props.footer != null && (entries.length > 0 || !!props.showFooterOnEmpty);
  const menu = <div ref={props.menuRef} className={[
      dropdownPrefix,
      hasHeader && `${dropdownPrefix}-has-header`,
      hasFooter && `${dropdownPrefix}-has-footer`,
    ].filter(Boolean).join(" ")} onPointerDownCapture={event=>{
      if (eventOriginatesWithin(event) && (event.target as Element).closest("[data-scrollbar-track]")) nav.cancelInitialScroll();
    }} onMouseDown={event => { if (eventOriginatesWithin(event)) event.preventDefault(); }}>
      <SelectMenu active={open && props.editorOpen !== false} scrollActive={nav.scrollActive} presentation={props} busy={busy} viewportRef={setViewport} onInteract={nav.cancelInitialScroll}
        tabIndex={inline && !searchable ? 0 : undefined}
        onKeyDown={inline && !searchable ? event => { if (event.key !== "Escape") handleMenuKey(event); } : undefined}
        id={listId} entries={entries} selected={new Set(keys)} multiple={multiple} activeKey={nav.activeKey}
        onActive={nav.setActive} onChoose={choose} renderOption={props.renderOption}/>
    </div>;
  const hasVisibleValue = showSelectionBox || Boolean(inputDisplayValue);
  const selectionNode = showSelectionBox ? (
    <span className={sf("selection")}>
      {hasCustomSelection ? !hideSingleSelection && (
        <span className={sf("label")}>{props.renderSelected?.()}</span>
      ) : multiple && props.showTags !== false ? (
        <>
          {visibleTags.map((option,index) => <Tag {...option.tagProps} key={option.key + "/" + index} show
            className={[sf("tag"), option.tagProps?.className].filter(Boolean).join(" ")}
            size={option.tagProps?.size ?? "sm"} nowrap={props.tagNowrap || option.tagProps?.nowrap}
            closable={canRemove(option)} closeButtonAriaLabel={option.tagProps?.closeButtonAriaLabel ?? t("common.close") + " " + option.label}
            onMouseDown={event => { event.preventDefault(); event.stopPropagation(); }}
            onClick={event => event.stopPropagation()}
            onClose={event => {
              option.tagProps?.onClose?.(event);
              if (!event.defaultPrevented && committedRemove.current?.(option.key, event.nativeEvent)) input.current?.focus();
            }}>
            {label(option)}</Tag>)}
          {visibleTags.length < tags.length && <Tag show size="sm" className={sf("summary")}>+{tags.length - visibleTags.length}</Tag>}
        </>
      ) : multiple ? (
        tags.map((option,index) => <span key={option.key + "/" + index} className={sf("label")}>
          {label(option)}{index < tags.length-1 ? props.separator ?? "," : ""}</span>)
      ) : customSingle && !hideSingleSelection ? (
        <span className={sf("label")}>{label(customSingle)}</span>
      ) : null}
    </span>
  ) : null;
  const reference =
    <div ref={setAnchor} className={[sel(),props.className].filter(Boolean).join(" ")} style={{...{"--c-select-input-align":props.textAlign},textAlign:props.textAlign,...props.style}}
      onClick={event=>{
        const target=event.target as HTMLElement;
        if (target.closest("[data-field-open-trigger]")) return;
        const selection=target.ownerDocument.getSelection();
        if (props.openTriggerTarget==="icon" || target.closest('button,a,[role="button"]') ||
            (target===input.current && input.current.selectionStart!==input.current.selectionEnd) ||
            (selection && !selection.isCollapsed && selection.containsNode(target,true))) event.stopPropagation();
      }}>
      <FieldDecorator
        className={[
          sf(),
          multiple && sf("--multiple"),
          props.tagNowrap && sf("--nowrap"),
          iconOnly && sf("--icon-trigger"),
        ].filter(Boolean).join(" ")}
        size={decorated.size}
        variant={decorated.variant}
        status={decorated.status}
        hint={decorated.hint}
        decorativeHint
        disabled={disabled}
        readOnly={readOnly}
        focused={focused}
        composing={searchInput.composing.current}
        loading={busy}
        loadingIcon={props.loadingIcon}
        loadingMode={props.loadingMode}
        placeholder={props.placeholder}
        value={hasSelection || query ? (inputDisplayValue || " ") : ""}
        prefix={props.prefix}
        suffix={suffix}
      >
        <span
          className={sf("content")}
          style={{
            "--c-internal-selection-text-align": props.textAlign,
            "--c-internal-selection-justify": props.textAlign
              ? { left: "left", center: "center", right: "right" }[props.textAlign]
              : undefined,
          } as CSSProperties}
        >
          {selectionNode}
          <input
            {...aria}
            name={props.name}
            ref={input}
            id={props.id}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-expanded={!!open}
            aria-haspopup={popupRole}
            aria-autocomplete={props["aria-autocomplete"] ?? (searchable ? "list" : "none")}
            aria-busy={busy || props["aria-busy"]}
            aria-controls={controls}
            aria-activedescendant={activeDescendant}
            aria-invalid={aria["aria-invalid"] ?? (decorated.status === "danger" ? true : undefined)}
            className={[
              sf("input"),
              hasVisibleValue && sf("input--with-value"),
              Boolean(props.placeholder) && (decorated.hint || hasVisibleValue) && sf("input--hide-placeholder"),
            ].filter(Boolean).join(" ")}
            disabled={disabled}
            readOnly={readOnly || !searchable}
            onFocus={event=>{setFocused(true);props.onFocus?.(event);}}
            onBlur={event=>{setFocused(false);props.onBlur?.(event);}}
            placeholder={decorated.hint || (multiple && tags.length) || hasCustomSelection || customSingle ? "" : open && searchable ? text || props.placeholder : props.placeholder}
            {...searchInput.inputProps}
            onKeyDown={onInputKeyDown}
          />
        </span>
      </FieldDecorator>
    </div>;
  if (inline) {
    const items = keys.map((key, index) => {
      const option = options.byKey.get(key);
      const entry = values[index];
      return { key, option, disabled: option?.disabled,
        label: option?.label ?? String(typeof entry === "object" ? entry[options.valueField] : entry) };
    });
    return <div className="c-selection-editor c-selection-editor--select c-selection-editor--desktop">
      <SelectedOptions items={items} limit={props.limit} disabled={blocked || busy}
        renderLabel={({ option }) => option && label(option)}
        onRemove={({ key, option }, event) => {
          if (blocked || busy || isFieldsetDisabled() || option?.disabled) return;
          publish(removeSelection(readValue(), key, options, props.emptyValues), event.nativeEvent);
          props.onRemove?.(option?.value);
        }} onClear={clear}>
        {searchable && reference}
        {menu}
      </SelectedOptions>
    </div>;
  }
  return <Trigger {...props.triggerProps} trigger="click" placement={props.triggerProps?.placement ?? "bottom-start"}
    unmountOnClose={props.triggerProps?.unmountOnClose ?? props.unmountOnClose ?? false}
    open={open} onOpenChange={changeOpen} disabled={disabled || readOnly} escToClose={false} closeOnClickReference={!!props.renderTrigger}
    renderReference={props.renderTrigger ? ({bindReference}) => props.renderTrigger?.({
      value, text, open,
      buttonProps: bindReference({
        ...aria, id: props.id, ref: bindTrigger, type: "button" as const, role: "combobox",
        disabled: !!(disabled || readOnly), "aria-expanded": open, "aria-haspopup": popupRole,
        "aria-controls": controls, "aria-busy": busy || props["aria-busy"],
        "aria-activedescendant": activeDescendant,
        "aria-invalid": aria["aria-invalid"] ?? (decorated.status === "danger" ? true : undefined),
        onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
          if (!(props.escapeToEditor && event.key === "Escape")) handleMenuKey(event);
        },
      }),
    }) : undefined}
    popupContainer={props.popupContainer ?? props.triggerProps?.popupContainer} autoFitPopupWidth={props.triggerProps?.autoFitPopupWidth ?? props.autoFitPopupWidth ?? true}
    content={menu}>{reference}</Trigger>;
});
