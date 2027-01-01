"use client";
import { useSelectInputKeyDown } from "../select/use-select-input-key-down";
import { IconDown } from "@cedar-design/icons-react/icon-down";
import { IconSearch } from "@cedar-design/icons-react/icon-search";
import type { TriggerInstance, TriggerProps } from "../trigger";
import { useSearchComposition } from "../_utils/use-search-composition";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { Fragment, useCallback, useContext, useId, useImperativeHandle, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, AriaAttributes, MouseEvent, ReactNode, Ref } from "react";
import { usePopupOwnership } from "./search-ownership";
import { FieldDecorator, type FieldDecoratorProps } from "../field-decorator";
import { FieldClearButton } from "../_components/FieldClearButton";
import { FormFieldContext, useFormErrorDescription } from "../form/context";
import { InputFeedback } from "../input/InputFeedback";
import type { CascaderAppearance } from "./Cascader";
import type { CascaderValue } from "./options";
import { Tag, type TagProps } from "../tag";
import { presentations } from "./presentations";
import { useI18n } from "../locale/runtime";
import { commonDefault } from "../locale/defaults/common";
import { fieldPresentationDefault } from "../locale/defaults/field-presentation";

const directCascaderLocale = { ...commonDefault, ...fieldPresentationDefault };
import type { EditorOptions, FieldEditorHandle } from "../_components/FieldEditor";

export type { CascaderTriggerOptions } from "./presentations";
const InlinePresentation = presentations.inline.component;

export interface CascaderTagItem {
  key: string;
  value: CascaderValue | CascaderValue[];
  label: string;
  closable: boolean;
  disabled?: boolean;
  tagProps?: TagProps;
}

export type CascaderFieldEvents = Pick<React.DOMAttributes<HTMLElement>, "onFocus" | "onBlur" | "onKeyDown">;
export interface CascaderFieldRenderers extends Pick<FieldDecoratorProps, "prefix" | "suffix" | "loadingIcon" | "renderClearIcon"> {
  renderLabel?: (item: CascaderTagItem) => ReactNode;
  renderSelected?: () => ReactNode;
  renderArrowIcon?: (state: { focus: boolean; menuOpen: boolean }) => ReactNode;
  renderSearchIcon?: () => ReactNode;
}

interface DirectProps extends CascaderFieldEvents, CascaderFieldRenderers, Pick<EditorOptions<unknown>, "open" | "defaultOpen" | "onOpenChange" | "popupContainer" | "placeholder"> {
  referenceRef?: (element: HTMLInputElement | null) => void;
  id: string;
  names: AriaAttributes;
  appearance: CascaderAppearance;
  invalid?: AriaAttributes["aria-invalid"];
  ownership: Pick<AriaAttributes, "aria-controls" | "aria-haspopup" | "aria-activedescendant">;
  editorRef: Ref<FieldEditorHandle>;
  disabled?: boolean;
  readOnly?: boolean;
  items: CascaderTagItem[];
  showTags: boolean;
  separator?: string;
  tagNowrap?: boolean;
  maxTagCount?: number;
  onRemove(key: string): void;
  text: string;
  busy: boolean;
  triggerProps?: Partial<TriggerProps>;
  openTriggerTarget?: "field" | "icon";
  autoFitPopupWidth?: boolean;
  unmountOnClose?: boolean;
  searchable: boolean;
  multiple?: boolean;
  inputValue?: string;
  defaultInputValue?: string;
  onInputValueChange?: (value: string) => void;
  searchDelay?: number;
  onSearch: (value: string) => void;
  onSearchPending?: (query: string) => void;
  syncQuery?: (query: string) => void;
  onPendingEnd: (pending: false) => void;
  onActivateOption: (origin: HTMLElement) => boolean;
  renderEditor(id: string, commitSelection: (publish: () => void) => void, canInteract: () => boolean, query: string, listId?: string, active?: string, focusFallback?: HTMLElement | null): ReactNode;
  onClear?: (event: MouseEvent<HTMLButtonElement>, resetQuery: () => void) => void;
}

function DirectMenu({ render, id, commitSelection, canInteract, query, listId, active, focusFallback }: {
  render: DirectProps["renderEditor"]; id: string; commitSelection(publish: () => void): void; canInteract(): boolean; query: string; listId?: string; active?: string;
  focusFallback?: HTMLElement | null;
}) {
  return render(id, commitSelection, canInteract, query, listId, active, focusFallback);
}

export function DirectCascader(props: DirectProps) {
  const { t } = useI18n(directCascaderLocale);
  const { feedbackStatus } = useContext(FormFieldContext);
  const { describe } = useFormErrorDescription();
  const referenceNames = { ...props.names, "aria-describedby": describe(props.names["aria-describedby"]) };
  const [focused, setFocused] = useState(false);
  const [localOpen, setLocalOpen] = useState(props.defaultOpen ?? false);
  const [trigger, setTrigger] = useState<HTMLButtonElement | HTMLInputElement | null>(null);
  const {referenceRef} = props;
  const bindTrigger = useCallback((element: HTMLInputElement | null) => {
    setTrigger(element);
    referenceRef?.(element);
  }, [referenceRef]);
  const disabledByFieldset = useFieldsetDisabled(trigger);
  const disabled = disabledByFieldset || props.disabled;
  const blocked = disabled || props.readOnly;
  const { open: controlledOpen, onOpenChange } = props;
  const iconOnly = props.openTriggerTarget === "icon";
  const open = !blocked && (controlledOpen ?? localOpen);
  const [content, setContent] = useState<HTMLDivElement | null>(null);
  const popupRef = useRef<TriggerInstance>(null);
  const escapeFocus = useRef<{origin: Element; root: Document | ShadowRoot} | null>(null);
  useLayoutEffect(() => {
    if (open || !escapeFocus.current) return;
    const { origin, root } = escapeFocus.current;
    escapeFocus.current = null;
    const document = origin.ownerDocument;
    if (root.activeElement === origin || document.activeElement === document.body) {
      trigger?.focus({preventScroll:true});
    }
  }, [open, trigger]);
  const container = props.popupContainer ?? props.triggerProps?.popupContainer;
  const sameRoot = usePopupOwnership(trigger, content, container === false);
  const moveFocus = useRef(false);
  const menuId = useId();

  const [input, setInput] = useState(props.defaultInputValue ?? "");
  const query = props.inputValue ?? input;
  const listMode = !!(props.searchable && !props.multiple && query);
  const listId = menuId + "-list";
  const [activeKey, setActiveKey] = useState<string>();
  const requestedActive = useRef<string | undefined>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef(props.onSearch);
  useLayoutEffect(() => { latest.current = props.onSearch; }, [props.onSearch]);
  const endPending = props.onPendingEnd;
  const cancelSearch = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = undefined;
    endPending(false);
  }, [endPending]);
  useLayoutEffect(() => {
    if (!open) cancelSearch();
  }, [open, cancelSearch]);
  useLayoutEffect(() => cancelSearch, [cancelSearch]);
  function activateSearchResult(key?: string) {
    requestedActive.current = key;
    setActiveKey(key);
  }
  const { inputValue, onInputValueChange: onQueryChange, syncQuery } = props;
  const wasOpen = useRef(open);
  const opening = useRef<object | undefined>(undefined);
  useLayoutEffect(() => {
    opening.current = open ? {} : undefined;
    return () => { opening.current = undefined; };
  }, [open]);
  const closeRequest = useRef<symbol | null>(null);
  useLayoutEffect(() => {
    const closingForFieldset = wasOpen.current && !open && disabledByFieldset && !closeRequest.current;
    if (wasOpen.current !== open) closeRequest.current = null;
    if (wasOpen.current && !open && query) {
      setInput("");
      activateSearchResult(undefined);
      onQueryChange?.("");
      if (inputValue === undefined) syncQuery?.("");
    }
    wasOpen.current = open;
    if (closingForFieldset) {
      if (controlledOpen === undefined) setLocalOpen(false);
      onOpenChange?.(false);
    }
  }, [open, query, onQueryChange, inputValue, syncQuery, disabledByFieldset, controlledOpen, onOpenChange]);
  function disabledAtEvent() { return fieldsetDisablesControl(trigger); }
  function updateQuery(next: string, dispatch: boolean) {
    if (next === query || disabledAtEvent()) return;
    setInput(next);
    activateSearchResult(undefined);
    clearTimeout(timer.current);
    const task = dispatch ? setTimeout(() => {
      if (timer.current !== task) return;
      timer.current = undefined;
      endPending(false);
      if (!disabledAtEvent()) latest.current(next);
    }, props.searchDelay ?? 500) : undefined;
    timer.current = task;
    props.onInputValueChange?.(next);
    // Aborting a loader can synchronously dispatch new input.
    if (task !== undefined && timer.current === task) props.onSearchPending?.(next);
  }
  function request(next: boolean) {
    if ((next && (blocked || disabledAtEvent())) || open === next || closeRequest.current) return;
    if (!next) {
      const closing = Symbol();
      closeRequest.current = closing;
      if (controlledOpen !== undefined) {
        // A controlled owner can keep the panel open for the next interaction.
        queueMicrotask(() => {
          if (closeRequest.current === closing) closeRequest.current = null;
        });
      }
    }
    if (controlledOpen === undefined) setLocalOpen(next);
    onOpenChange?.(next);
  }
  useImperativeHandle(props.editorRef, () => ({
    requestOpen() { if (blocked || disabledAtEvent()) return false; request(true); return true; },
    focus() { trigger?.focus(); },
    blur() { trigger?.blur(); },
  }));
  const focusMenu = useCallback(() => {
    content?.querySelector<HTMLElement>('input[type="search"], input[data-result-key]:enabled, [tabindex="0"]:not([aria-disabled="true"]), button:enabled')?.focus();
  }, [content]);
  useLayoutEffect(() => {
    if (open && content && moveFocus.current) {
      focusMenu();
      moveFocus.current = false;
    }
    if (!open) moveFocus.current = false;
  }, [open, content, focusMenu]);
  function canInteract() { return open && !closeRequest.current && !disabledAtEvent(); }
  function closeOnPanelEscape(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229 ||
      !canInteract() || props.triggerProps?.escToClose === false || props.triggerProps?.restoreFocus === false ||
      !event.nativeEvent.composedPath().includes(event.currentTarget) ||
      !popupRef.current?.isTopLayer(event.nativeEvent)) return;
    const root = event.currentTarget.getRootNode() as Document | ShadowRoot;
    const origin = root.activeElement;
    if (!origin || !event.currentTarget.contains(origin)) return;
    event.preventDefault();
    const pending = {origin, root};
    escapeFocus.current = pending;
    try {
      request(false);
    } finally {
      queueMicrotask(() => {
        if (escapeFocus.current === pending) escapeFocus.current = null;
      });
    }
  }
  function commitSelection(publish: () => void) {
    const session = opening.current;
    if (!session || !canInteract()) return;
    publish();
    if (opening.current !== session || closeRequest.current || disabledAtEvent()) return;
    if (props.multiple) updateQuery("", true);
    else request(false);
    if (!opening.current || opening.current === session) trigger?.focus();
  }

  const searchInput = useSearchComposition(query, !!blocked || !props.searchable, next => {
    if (disabledAtEvent()) return;
    if (!iconOnly) request(true);
    updateQuery(next, !!open || !iconOnly);
  }, open);
  function removeLastChoice(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Backspace" || !props.multiple || query) return;
    const last = props.items.slice().reverse().find(item => item.closable);
    if (!last) return;
    event.preventDefault();
    props.onRemove(last.key);
  }
  function searchResults() {
    return Array.from(content?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? []);
  }
  function readSearchCandidate(event: KeyboardEvent<HTMLInputElement>) {
    if (!open || !listMode || event.key !== "Enter" ||
      event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    const results = searchResults();
    const active = results.find(result => result.dataset.resultKey === requestedActive.current);
    return (active ?? results[0])?.dataset.resultKey;
  }
  function handleSearchKey(event: KeyboardEvent<HTMLInputElement>) {
    if (blocked || disabledAtEvent() || props.busy || closeRequest.current || event.defaultPrevented ||
        event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    removeLastChoice(event);
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Enter") return;
    if (!open) { event.preventDefault(); request(true); return; }
    if (!listMode) {
      if (event.key === "ArrowDown") { event.preventDefault(); focusMenu(); }
      if (event.key === "Enter" && props.onActivateOption(event.currentTarget)) event.preventDefault();
      return;
    }
    const choices = searchResults();
    if (!choices.length) return;
    const index = choices.findIndex(item => item.dataset.resultKey === requestedActive.current);
    event.preventDefault();
    if (event.key === "Enter") { (choices[index] ?? choices[0]).click(); return; }
    const next = index < 0 ? (event.key === "ArrowDown" ? 0 : choices.length - 1) :
      (index + (event.key === "ArrowDown" ? 1 : -1) + choices.length) % choices.length;
    activateSearchResult(choices[next].dataset.resultKey);
    choices[next].scrollIntoView?.({block:"nearest"});
  }
  const handleInputKeyDown = useSelectInputKeyDown(open, readSearchCandidate, props.onKeyDown, handleSearchKey, searchInput.composing);
  function inputKey(event: KeyboardEvent<HTMLInputElement>) {
    const wasComposing = searchInput.composing.current;
    handleInputKeyDown(event);
    if (event.key === "Escape" && (wasComposing || searchInput.composing.current)) event.stopPropagation();
  }
  useLayoutEffect(() => {
    if (!activeKey || !listMode || !open || !content) return;
    const reconcile = () => {
      const options = searchResults();
      const key = requestedActive.current;
      if (key && !options.some(option => option.dataset.resultKey === key)) activateSearchResult(options[0]?.dataset.resultKey);
    };
    reconcile();
    const observer = new MutationObserver(reconcile);
    observer.observe(content, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-disabled", "data-result-key"] });
    return () => observer.disconnect();
  });
  const popupType = listMode ? "listbox" : "dialog";
  const hasPopup = props.ownership["aria-haspopup"] === undefined ? popupType : props.ownership["aria-haspopup"];
  const targetId = listMode ? listId : menuId;
  const ownsPopup = sameRoot && open && hasPopup === popupType && !(listMode && props.busy);
  const controls = props.ownership["aria-controls"] === undefined ? (ownsPopup ? targetId : undefined) : props.ownership["aria-controls"];
  const activeId = props.ownership["aria-activedescendant"] === undefined
    ? ownsPopup && controls === listId && activeKey ? listId + "-" + encodeURIComponent(activeKey) : undefined
    : props.ownership["aria-activedescendant"];
  const customSelection = props.items.length > 0 && (props.multiple || !props.searchable || !query) &&
    (!!props.renderSelected || (!!props.renderLabel && !props.showTags));
  const tags = props.showTags && !customSelection ? props.items : [];
  const selectedContent = !customSelection ? undefined : props.renderSelected ? props.renderSelected() :
    props.items.map((item, index) => <Fragment key={item.key}>
      {index > 0 && (props.separator ?? ",")}{props.renderLabel?.(item)}
    </Fragment>);
  const shown = props.maxTagCount && props.maxTagCount > 0 ? tags.slice(0, props.maxTagCount) : tags;
  const {textAlign,...decoration}=props.appearance;
  const placeholder=props.placeholder ?? t("common.placeholderSelect");
  return <InlinePresentation triggerRef={popupRef} controller={{
    props: {
      autoFitPopupWidth: props.autoFitPopupWidth ?? false,
      unmountOnClose: props.unmountOnClose,
      triggerProps: { updateAtScroll: props.searchable, ...props.triggerProps },
      popupContainer: container,
      openTriggerTarget: props.openTriggerTarget,
      filterable: props.searchable,
    },
    computedOpen: open,
    mergedDisabled: disabled,
    mergedReadonly: props.readOnly,
    handleOpenChange: request,
  }} content={
      <div ref={setContent}
        id={menuId} role={listMode ? undefined : "dialog"} {...props.names}
        aria-label={props.names["aria-label"] ?? props.placeholder ?? t("fieldPresentation.edit")}
        onKeyDown={closeOnPanelEscape}
        onKeyDownCapture={event => {
          if (event.currentTarget.contains(event.target as Node)) props.onKeyDown?.(event);
        }}>
        <DirectMenu render={props.renderEditor} id={menuId + "-editor"} commitSelection={commitSelection} canInteract={canInteract}
          query={query} listId={listMode ? listId : undefined} active={activeKey} focusFallback={trigger} />
      </div>}>
    <div className={iconOnly ? "c-cascader c-cascader--icon-trigger" : "c-cascader"} onClick={event => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-field-open-trigger]")) return;
      if (iconOnly || target.closest(".c-selection-field__selection") ||
          (target.tagName === "INPUT" && (target as HTMLInputElement).selectionStart !== (target as HTMLInputElement).selectionEnd)) {
        event.stopPropagation();
      }
    }}>
      <FieldDecorator {...decoration} id={props.id} tag="div" placeholder={placeholder}
        className={[
          "c-selection-field",
          props.multiple && "c-selection-field--multiple",
          props.tagNowrap && "c-selection-field--nowrap",
          iconOnly && "c-selection-field--icon-trigger",
        ].filter(Boolean).join(" ")}
        style={{textAlign}} value={props.text || query} focused={focused || open}
        disabled={disabled} readOnly={props.readOnly} loading={props.busy} loadingIcon={props.loadingIcon} prefix={props.prefix}
        onFocusCapture={()=>setFocused(true)} onBlurCapture={event=>{
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
        suffix={<>
          {props.onClear && !blocked && !props.busy && <FieldClearButton label={t("common.clear")} renderIcon={props.renderClearIcon}
            onClear={event => { if (!disabledAtEvent()) props.onClear?.(event, () => updateQuery("", open)); }} />}
          {(!props.busy || decoration.loadingMode === "line") && <button type="button" data-field-open-trigger="" disabled={!!blocked}
        className={open && !props.searchable ? "c-selection-field__icon c-selection-field__icon--open" : "c-selection-field__icon"}
        tabIndex={listMode ? -1 : undefined} aria-label={placeholder}
        aria-expanded={open} aria-haspopup={hasPopup} aria-controls={controls}>
        {props.searchable && open ? (props.renderSearchIcon ? props.renderSearchIcon() : <IconSearch aria-hidden="true" />) :
          props.renderArrowIcon ? props.renderArrowIcon({ focus: focused, menuOpen: open }) :
          <IconDown aria-hidden="true" />}
      </button>}{props.suffix}<InputFeedback status={feedbackStatus} /></>}>
        <span
          className="c-selection-field__content"
          style={{
            "--c-internal-selection-text-align": textAlign,
            "--c-internal-selection-justify": textAlign
              ? { left: "left", center: "center", right: "right" }[textAlign]
              : undefined,
          } as CSSProperties}
        >
          {(customSelection || tags.length > 0 || (!query && props.text)) && (
            <span className="c-selection-field__selection">
              {customSelection ? (
                <span className="c-selection-field__label">{selectedContent}</span>
              ) : tags.length > 0 ? (
                <>
                  {shown.map(item => <Tag {...item.tagProps} key={item.key} show
                    className={["c-selection-field__tag", item.tagProps?.className].filter(Boolean).join(" ")}
                    size={item.tagProps?.size ?? "sm"}
                    nowrap={props.tagNowrap || item.tagProps?.nowrap} closable={!blocked && item.closable}
                    closeButtonAriaLabel={item.tagProps?.closeButtonAriaLabel ?? t("fieldPresentation.selectionRemove") + " " + item.label}
                    onMouseDown={event => { event.preventDefault(); event.stopPropagation(); }}
                    onClick={event => event.stopPropagation()}
                    onClose={event => { item.tagProps?.onClose?.(event); if (!event.defaultPrevented && !disabledAtEvent()) props.onRemove(item.key); }}>
                    {props.renderLabel ? props.renderLabel(item) : item.label}
                  </Tag>)}
                  {shown.length < tags.length && <Tag className="c-selection-field__summary" show size="sm">+{tags.length - shown.length}</Tag>}
                </>
              ) : (
                <span className="c-selection-field__label">{props.text}</span>
              )}
            </span>
          )}
          <input {...referenceNames} id={props.id} ref={bindTrigger} type="text" role="combobox" autoComplete="off"
            {...(props.searchable ? searchInput.inputProps : { value: "" })}
            className={[
              "c-selection-field__input",
              props.items.length && !query && "c-selection-field__input--with-value",
              decoration.hint && "c-selection-field__input--hide-placeholder",
            ].filter(Boolean).join(" ")}
            placeholder={placeholder} disabled={disabled} readOnly={!props.searchable || props.readOnly}
            aria-readonly={props.readOnly || undefined} aria-invalid={props.invalid ?? (decoration.status === "danger" ? true : undefined)} aria-busy={props.busy || undefined}
            aria-autocomplete={props.searchable ? "list" : "none"} aria-expanded={open} aria-haspopup={hasPopup}
            aria-controls={controls} aria-activedescendant={activeId}
            onFocus={props.onFocus} onBlur={props.onBlur} onKeyDown={props.searchable ? inputKey : event => {
              props.onKeyDown?.(event);
              if (blocked || disabledAtEvent() || props.busy || closeRequest.current || event.defaultPrevented || event.nativeEvent.isComposing || event.keyCode === 229 ||
                event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
              removeLastChoice(event);
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                if (!iconOnly) request(!open);
                return;
              }
              if (event.key !== "ArrowDown") return;
              event.preventDefault();
              if (open) focusMenu();
              else { moveFocus.current = true; request(true); }
            }} />
        </span>
      </FieldDecorator>
    </div>
  </InlinePresentation>;
}
