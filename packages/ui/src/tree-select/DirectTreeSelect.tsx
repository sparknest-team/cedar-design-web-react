"use client";
import { IconDown } from "@cedar-design/icons-react/icon-down";
import { IconSearch } from "@cedar-design/icons-react/icon-search";
import { anchorDirection } from "../trigger/anchor-direction";
import { useConfig } from "../config-provider/context";
import { useSelectInputKeyDown } from "../select/use-select-input-key-down";
import { useSearchComposition } from "../_utils/use-search-composition";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import {useCallback, useContext, useId, useRef, useState, type KeyboardEventHandler, type FocusEventHandler, type RefObject, type ReactNode, type AriaAttributes, type ComponentProps, type ReactElement, type KeyboardEvent} from "react";
import {FieldEditor, type EditorOptions, type FieldEditorHandle} from "../_components/FieldEditor";
import {fieldReadClass} from "../_components/field-edit-mode";
import {cloneEditorValue, sameEditorSnapshot} from "../_components/clone-editor-value";
import {SelectedOptions} from "../_components/SelectedOptions";
import {FieldClearButton} from "../_components/FieldClearButton";
import {usePopupOwnership} from "../cascader/search-ownership";
import {FieldDecorator, type FieldDecoratorProps} from "../field-decorator";
import {InputGroupContext} from "../input/context";
import {InputFeedback} from "../input/InputFeedback";
import {FormFieldContext, useFormErrorDescription} from "../form/context";
import {Tag} from "../tag";
import {Trigger, type TriggerProps} from "../trigger";
import {useI18n} from "../locale/runtime";
import {commonDefault} from "../locale/defaults/common";
import {fieldPresentationDefault} from "../locale/defaults/field-presentation";

const directTreeSelectLocale = { ...commonDefault, ...fieldPresentationDefault };
import {flatten, type TreeNodeValue} from "../tree/model";
import type {TreeKeyboardDelegate} from "../tree/Tree";
import {TreeSelectPanel} from "./TreeSelectPanel";
import {resolveSelection, type FallbackOption, type TreeSelectLabelValue, type TreeSelectValue} from "./selection";

type OwnedTriggerOption = "open" | "defaultOpen" | "onOpenChange" | "disabled" | "popupContainer" |
  "closeOnClickReference" | "autoFitTransformOrigin" | "children" | "content";
export type TreeSelectTriggerOptions = Omit<TriggerProps, OwnedTriggerOption> & Partial<Record<OwnedTriggerOption, never>>;
export interface TreeSelectTriggerSlotProps {
  text: string;
  open: boolean;
  triggerProps: AriaAttributes & {
    id?: string;
    role: "combobox";
    disabled?: boolean;
    onBlur?: () => void;
    ref: (node: HTMLElement | null) => void;
    onKeyDown: KeyboardEventHandler<HTMLElement>;
  };
}
export interface DirectTreeSelectProps extends Omit<ComponentProps<typeof TreeSelectPanel>, "keys"|"readKeys"|"query"|"onChange"|"panelRef"|"navigation">, AriaAttributes {
  editMode?: EditorOptions<TreeSelectValue | undefined>["editMode"];
  beforeCommit?: EditorOptions<TreeSelectValue | undefined>["beforeCommit"];
  needConfirm?: boolean;
  editorRef?: RefObject<FieldEditorHandle | null>;
  inlineEditor?: boolean;
  editorCanInteract?: () => boolean;
  readDraft?: () => TreeSelectValue | undefined;
  onCustomBlur?: () => void;
  id?: string;
  readPretty?: boolean;
  emptyText?: string;
  renderRead?: (scope: {value: TreeSelectValue | undefined; text: string}) => ReactNode;
  fieldRef?: (node: HTMLElement | null) => void;
  value?: TreeSelectValue;
  defaultValue?: TreeSelectValue;
  onChange?: (value: TreeSelectValue | undefined) => void;
  labelInValue?: boolean;
  fallbackOption?: FallbackOption;
  emptyValues?: readonly unknown[];
  emptyValue?: TreeSelectValue | (() => TreeSelectValue | undefined);
  inputValue?: string;
  defaultInputValue?: string;
  onInputValueChange?: (query: string) => void;
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onSearch?: (query: string) => void;
  filterable?: boolean;
  retainInputValue?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  size?: FieldDecoratorProps["size"];
  variant?: FieldDecoratorProps["variant"];
  status?: FieldDecoratorProps["status"];
  loadingMode?: FieldDecoratorProps["loadingMode"];
  maxTagCount?: number;
  openTriggerTarget?: "field" | "icon";
  triggerProps?: Partial<TriggerProps>;
  prefix?: ReactNode;
  suffix?: ReactNode;
  loadingIcon?: ReactNode;
  renderClearIcon?: FieldDecoratorProps["renderClearIcon"];
  renderArrowIcon?: (scope: {focus: boolean; menuOpen: boolean}) => ReactNode;
  renderSearchIcon?: () => ReactNode;
  renderSelected?: () => ReactNode;
  renderLabel?: (item: TreeSelectLabelValue) => ReactNode;
  renderTrigger?: (scope: TreeSelectTriggerSlotProps) => ReactElement;
  popupContainer?: TriggerProps["popupContainer"];
}

export function DirectTreeSelect(props: DirectTreeSelectProps) {
  const {t, i18nMessage} = useI18n(directTreeSelectLocale);
  const group = useContext(InputGroupContext);
  const {status: formStatus, size: formSize, feedbackStatus} = useContext(FormFieldContext);
  const {describe} = useFormErrorDescription();
  const resolvedStatus = props.inlineEditor ? undefined : (props.status ?? group?.status ?? formStatus);
  const resolvedInvalid = props["aria-invalid"] ?? (resolvedStatus === "danger" ? true : undefined);
  const treeId = useId();
  const [focused, setFocused] = useState(false);
  const keyboard = useRef<TreeKeyboardDelegate>(null);
  const [activeId,setActiveId] = useState<string>();
  const config = useConfig();
  const { dir, size: configSize } = config;
  const resolvedSize = props.size ?? group?.size ?? formSize ?? configSize ?? "md";
  const [field,setField] = useState<HTMLElement | null>(null);
  const disabledByFieldset = useFieldsetDisabled(field);
  const disabled = disabledByFieldset || props.disabled;
  const {fieldRef} = props;
  const attachField = useCallback((node: HTMLElement | null) => {
    setField(node);
    fieldRef?.(node);
  }, [fieldRef]);
  const [panel,setPanel] = useState<HTMLDivElement | null>(null);
  const ownsTree = usePopupOwnership(field,panel,props.inlineEditor || props.popupContainer === false);
  const multi = !!(props.multiple || props.treeCheckable);
  const searchable = props.filterable ?? props.multiple;
  const [local,setLocal] = useState(props.defaultValue);
  const [rawLocal,setRawLocal] = useState(props.defaultValue);
  const [defaultLabels] = useState(() => {
    const initial = props.defaultValue;
    const values = initial == null ? [] : Array.isArray(initial) ? initial : [initial];
    return new Map(values.flatMap(item => typeof item === "object" ? [[item.value, item] as const] : []));
  });
  const [localOpen,setOpen] = useState(!!props.defaultOpen);
  const [localQuery,setQuery] = useState(props.defaultInputValue ?? "");
  const {inputValue, onInputValueChange, retainInputValue, open: controlledOpen, onOpenChange} = props;
  const query = inputValue ?? localQuery;
  const requestedOpen = controlledOpen ?? localOpen;
  const deferred = !!props.editMode && props.editMode !== "direct";
  const open = !props.readPretty && !(deferred ? props.disabled : disabled) && !props.readOnly && requestedOpen;
  const editorOpen = deferred && open && !disabledByFieldset;
  const wasEditorOpen = useRef(editorOpen);
  const updateQuery = useCallback((next: string) => {
    if (inputValue === undefined) setQuery(next);
    onInputValueChange?.(next);
  }, [inputValue, onInputValueChange]);
  const blocked = disabled || props.readOnly || props.loading;
  const closeRequest = useRef<symbol | null>(null);
  const opening = useRef<object | undefined>(undefined);
  const wasDirectOpen = useRef(false);
  useLayoutEffect(() => {
    const direct = !deferred && !props.inlineEditor;
    const directOpen = direct && open;
    const closingForFieldset = direct && wasDirectOpen.current && disabledByFieldset && !closeRequest.current;
    wasDirectOpen.current = directOpen;
    if (closingForFieldset) {
      if (controlledOpen === undefined) setOpen(false);
      if (!retainInputValue && query) updateQuery("");
      onOpenChange?.(false);
    }
  }, [deferred, props.inlineEditor, open, disabledByFieldset, controlledOpen, onOpenChange, retainInputValue, query, updateQuery]);
  useLayoutEffect(() => {
    closeRequest.current = null;
    opening.current = open ? {} : undefined;
    return () => { opening.current = undefined; };
  }, [open]);
  function disabledAtEvent() { return fieldsetDisablesControl(field); }
  function canInteract() { return open && !blocked && !closeRequest.current && !disabledAtEvent(); }
  const selectable = props.selectable === "leaf" ? (_:unknown, info:{isLeaf:boolean}) => info.isLeaf : props.selectable ?? true;
  const rows = flatten(props.data,props.fieldNames ?? {},selectable,props.treeCheckable ? selectable : false,!!props.loadMore);
  const byKey = new Map(rows.map(row => [row.key,row]));
  const controlled = props.value !== undefined;
  const [previous,setPrevious] = useState<TreeSelectLabelValue[]>([]);
  const [wasControlled, setWasControlled] = useState(controlled);
  const released = wasControlled && !controlled;
  if (wasControlled !== controlled) {
    setWasControlled(controlled);
    if (released) {
      setLocal(undefined);
      setRawLocal(undefined);
      setPrevious([]);
    }
  }
  const initialLabels = controlled ? undefined : defaultLabels;
  const selection = resolveSelection(
    controlled ? props.value : released ? undefined : local, byKey, props,
    controlled || released ? [] : previous, initialLabels,
  );
  const latestSelection = useRef(selection);
  const pendingValue = useRef<TreeSelectValue | undefined>(undefined);
  const previousValue = useRef(props.value);
  const onChange = useRef(props.onChange);
  const notificationLifetime = useRef(0);
  useLayoutEffect(() => {
    latestSelection.current = selection;
    onChange.current = props.onChange;
    if (previousValue.current !== props.value) {
      previousValue.current = props.value;
      const accepted = props.labelInValue ? selection.labels : selection.keys;
      pendingValue.current = multi ? accepted : accepted[0];
    }
  });
  useLayoutEffect(() => () => { notificationLifetime.current++; }, []);
  function readSelection() {
    if (!props.readDraft) return controlled ? selection : latestSelection.current;
    const draft = props.readDraft();
    return Object.is(draft, props.value)
      ? selection
      : resolveSelection(draft, byKey, props, selection.labels, initialLabels);
  }
  if (!controlled && (previous.length !== selection.labels.length || previous.some((item,i) =>
    item.value !== selection.labels[i].value || item.label !== selection.labels[i].label))) setPrevious(selection.labels);
  const [wasReading,setWasReading] = useState(!!props.readPretty);
  if (wasReading !== !!props.readPretty) {
    setWasReading(!!props.readPretty);
    if (props.readPretty) { setOpen(false); setQuery(""); }
  }
  function request(next:boolean) {
    if (props.inlineEditor) return;
    if ((next && (disabled || props.readOnly || disabledAtEvent())) || next === open || closeRequest.current) return;
    if (!next) {
      const closing = Symbol();
      closeRequest.current = closing;
      if (props.open !== undefined) {
        // The owner may keep the panel open for subsequent events.
        queueMicrotask(() => {
          if (closeRequest.current === closing) closeRequest.current = null;
        });
      }
    }
    if (props.open === undefined) setOpen(next);
    props.onOpenChange?.(next);
  }
  const updateEditorOpen = useCallback((next: boolean) => {
    if (controlledOpen === undefined) setOpen(next);
    onOpenChange?.(next);
  }, [controlledOpen, onOpenChange]);
  useLayoutEffect(() => {
    const closed = wasEditorOpen.current && !editorOpen;
    wasEditorOpen.current = editorOpen;
    if (closed && !retainInputValue && query) updateQuery("");
  }, [editorOpen, retainInputValue, query, updateQuery]);
  const iconOnly = !props.inlineEditor && props.openTriggerTarget === "icon";
  function canEditQuery() {
    return !disabledAtEvent() && props.editorCanInteract?.() !== false;
  }
  function changeQuery(next: string) {
    if (next === query || !canEditQuery()) return;
    if (!iconOnly) request(true);
    updateQuery(next);
    if (canEditQuery()) props.onSearch?.(next);
  }
  const searchInput = useSearchComposition(query, !!(disabled || props.readOnly || props.readPretty || !searchable), changeQuery, open);
  const handleInputKeyDown = useSelectInputKeyDown(open, event => {
    if (open && !event.ctrlKey && !event.altKey && !event.metaKey) return keyboard.current?.readActiveKey();
  }, props.onKeyDown, navigate, searchInput.composing);
  function inputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const wasComposing = searchInput.composing.current;
    handleInputKeyDown(event);
    if (event.key === "Escape" && (wasComposing || searchInput.composing.current ||
      event.nativeEvent.isComposing || event.keyCode === 229)) event.stopPropagation();
  }
  function readClearState() {
    if (blocked || disabledAtEvent() || props.readPretty || deferred || (!props.clearable && !props.inlineEditor)) return;
    const { keys, labels } = readSelection();
    return { keys, labels, multi, labelInValue: props.labelInValue };
  }
  const currentClearState = useRef<(() => ReturnType<typeof readClearState>) | null>(null);
  useLayoutEffect(() => {
    currentClearState.current = readClearState;
    return () => { currentClearState.current = null; };
  });
  function commit(keys:TreeNodeValue[], clearing = false) {
    if (blocked || disabledAtEvent()) return;
    const current = readSelection();
    const updated = resolveSelection(keys, byKey, props, current.labels, initialLabels);
    const values = props.labelInValue ? updated.labels : keys;
    const configuredEmpty = clearing && props.emptyValue !== undefined;
    const emptiesSelection = configuredEmpty && keys.length === 0;
    const resolveEmpty = () => typeof props.emptyValue === "function" ? props.emptyValue() : props.emptyValue;
    const resolvesImmediately = emptiesSelection && typeof props.emptyValue === "function";
    const previousClear = resolvesImmediately ? cloneEditorValue(currentClearState.current?.()) : undefined;
    const next = emptiesSelection ? resolveEmpty() : multi ? values : values[0];
    if (disabledAtEvent() || (resolvesImmediately &&
      (!previousClear || !sameEditorSnapshot(previousClear, currentClearState.current?.())))) return;
    if (!controlled) {
      latestSelection.current = emptiesSelection ? resolveSelection(next, byKey, props, updated.labels, initialLabels) : updated;
      setLocal(emptiesSelection ? next : multi ? keys : keys[0]);
      setRawLocal(next);
    }
    if (props.inlineEditor) {
      props.onChange?.(next);
    } else {
      pendingValue.current = next;
      const lifetime = notificationLifetime.current;
      queueMicrotask(() => {
        if (notificationLifetime.current !== lifetime) return;
        if (configuredEmpty && !emptiesSelection && typeof props.emptyValue === "function") {
          const previous = cloneEditorValue(currentClearState.current?.());
          if (!previous) return;
          const resolved = resolveEmpty();
          if (!sameEditorSnapshot(previous, currentClearState.current?.())) return;
          onChange.current?.(resolved);
          return;
        }
        const value = configuredEmpty ? emptiesSelection ? next : resolveEmpty() : pendingValue.current;
        onChange.current?.(value);
      });
    }
    if (clearing) props.onClear?.();
  }
  const text = selection.labels.map(item => item.label).join(", ");
  const placeholder = props.placeholder ?? t("common.placeholderSelect");
  const aria = Object.fromEntries(Object.entries(props).filter(([key]) => key.startsWith("aria-")));
  if (props.inlineEditor) aria["aria-describedby"] = describe(props["aria-describedby"]);
  if (props.readPretty) {
    const value = controlled ? props.value : rawLocal;
    const readText = text || (props.emptyText ?? "-");
    return <div className="c-tree-select c-tree-select--read-pretty c-field-presentation-host"><div id={props.id} role="group" className={fieldReadClass(resolvedSize, formSize, config)} {...aria}>
      {props.renderRead ? props.renderRead({value,text}) : readText}
    </div></div>;
  }
  if (deferred) {
    const value = controlled ? props.value : rawLocal;
    function publish(next: TreeSelectValue | undefined) {
      if (!controlled) {setRawLocal(next); setLocal(next);}
      props.onChange?.(next);
    }
    return <div className={`c-tree-select c-tree-select--${props.editMode ?? "click"} c-field-presentation-host`}><FieldEditor<TreeSelectValue | undefined> editorRef={props.editorRef} referenceRef={attachField} id={props.id ?? treeId}
      options={{...props,placeholder,open:requestedOpen,onOpenChange:updateEditorOpen}} value={value} text={text} blocked={!!(props.disabled || props.readOnly)}
      referenceAriaDisabled={props.disabled ? true : props["aria-disabled"] ?? null}
      commitClearOnSelection copyValue={cloneEditorValue} equal={sameEditorSnapshot} valid={() => !props.loading} publish={publish}
      publishSelection={(props.needConfirm ?? props.multiple) ? undefined : publish}
      restoreRejectedSelection
      clear={props.clearable && !props.loading ? () => {
        if (props.emptyValue !== undefined) return typeof props.emptyValue === "function" ? props.emptyValue() : props.emptyValue;
        return Array.isArray(value) ? [] : props.defaultValue;
      } : undefined}
      renderField={(draft,update,pending,_confirm,_select,readDraft,canEdit) => <DirectTreeSelect {...props} editMode="direct" inlineEditor
        editorCanInteract={canEdit} fieldRef={undefined} value={draft ?? null} readDraft={readDraft} open readOnly={pending} clearable={false}
        inputValue={query} onInputValueChange={updateQuery} onChange={update}/>}/></div>;
  }
  function selectKeys(keys: TreeNodeValue[]) {
    const session = opening.current;
    if (!session || !canInteract()) return;
    commit(keys);
    if (opening.current === session && !disabledAtEvent() && !retainInputValue && query) updateQuery("");
    if (opening.current === session && !multi) request(false);
  }
  const content = <TreeSelectPanel {...props} navigation={{delegate:keyboard,onActiveId:setActiveId,open,canInteract}} panelRef={setPanel} keys={selection.keys}
        readKeys={props.readDraft || !controlled ? () => readSelection().keys : undefined} treeProps={{...props.treeProps,id:treeId}} query={query}
        onChange={selectKeys}/>;
  const hasPopup = props["aria-haspopup"] ?? "tree";
  const controls = props["aria-controls"] ?? (open && ownsTree && hasPopup === "tree" ? treeId : undefined);
  const active = props["aria-activedescendant"] ?? (open && ownsTree && controls === treeId && hasPopup === "tree" ? activeId : undefined);
  function navigate(event: KeyboardEvent<HTMLElement>) {
    if (searchInput.composing.current || event.nativeEvent.isComposing || event.keyCode === 229) {
      if (event.key === "Escape") event.stopPropagation();
      return;
    }
    if (blocked || disabledAtEvent() || closeRequest.current || event.defaultPrevented ||
        event.ctrlKey || event.altKey || event.metaKey) return;
    if (multi && !query && event.key === "Backspace" && !event.shiftKey) {
      const current = readSelection();
      const last = current.labels.slice().reverse().find(item => current.removable.has(item.value));
      if (last) {
        event.preventDefault();
        commit(current.removeKey(last.value));
      }
      return;
    }
    if (event.key === "Escape" && open && !props.inlineEditor && props.triggerProps?.escToClose !== false) {
      event.preventDefault(); request(false);
    } else if (!open && ["Enter","ArrowDown","ArrowUp"].includes(event.key)) {
      event.preventDefault(); event.stopPropagation(); request(true);
    } else if (open && keyboard.current?.navigate(event.nativeEvent,anchorDirection(event.currentTarget, dir) === "rtl")) {
      event.preventDefault(); event.stopPropagation();
    }
  }
  const visibleTags = props.maxTagCount && props.maxTagCount > 0
    ? selection.labels.slice(0, props.maxTagCount) : selection.labels;
  const showEditorSelection = props.inlineEditor && multi;
  const showSelection = selection.labels.length > 0 && (multi || !searchable || !query);
  const selected = showSelection ? props.renderSelected?.() : undefined;
  const singleLabel = showSelection && selected == null && !multi && selection.labels[0] ? props.renderLabel?.(selection.labels[0]) : undefined;
  const customSelection = selected ?? singleLabel;
  const control = (
    <div className="c-tree-select" onClick={event => {
      if (iconOnly && !(event.target as Element).closest("[data-field-open-trigger]")) event.stopPropagation();
    }}>
      <FieldDecorator decorativeHint
        className={[
          "c-selection-field",
          multi && "c-selection-field--multiple",
          iconOnly && "c-selection-field--icon-trigger",
        ].filter(Boolean).join(" ")}
        value={text || query} focused={focused || open} disabled={disabled} readOnly={props.readOnly} loading={props.loading}
        loadingMode={props.loadingMode} size={resolvedSize} status={resolvedStatus} variant={props.variant ?? group?.variant ?? "outline"}
        prefix={props.prefix} loadingIcon={props.loadingIcon} renderClearIcon={props.renderClearIcon}
        suffix={<>
          {props.inlineEditor && open && searchable && query && <FieldClearButton
            label={i18nMessage.fieldPresentation?.clearSearch ?? t("common.clear") + " " + t("fieldPresentation.search")}
            onClear={() => {
              if (searchInput.composing.current || !canEditQuery()) return;
              changeQuery("");
              if (canEditQuery()) field?.focus();
            }} />}
          {!props.inlineEditor && (!props.loading || props.loadingMode === "line") && <button type="button" data-field-open-trigger="" disabled={disabled || props.readOnly}
          className={open && !searchable ? "c-selection-field__icon c-selection-field__icon--open" : "c-selection-field__icon"}
          aria-label={placeholder} aria-haspopup={hasPopup} aria-expanded={open} aria-controls={controls}
          onMouseDown={event => event.preventDefault()} onClick={event => {
            event.stopPropagation(); field?.focus(); request(!open);
          }}>{searchable && open ? props.renderSearchIcon?.() ?? <IconSearch aria-hidden="true" />
            : props.renderArrowIcon?.({focus: focused, menuOpen: open}) ?? <IconDown aria-hidden="true" />}</button>}{props.suffix}<InputFeedback status={props.inlineEditor ? undefined : feedbackStatus} /></>}
        clearable={!!props.clearable && !blocked && !!selection.keys.length}
        onClear={() => commit(readSelection().clearKeys(),true)}>
        <span className="c-selection-field__content">
          {(customSelection != null || (!showEditorSelection && selected == null && multi && visibleTags.length > 0)) && (
            <span className="c-selection-field__selection">
              {customSelection != null ? (
                <span className="c-selection-field__label">{customSelection}</span>
              ) : (
                <>
                  {visibleTags.map(item => <Tag key={typeof item.value + ":" + item.value} className="c-selection-field__tag" size="sm" show
                    closable={!blocked && selection.removable.has(item.value)} closeButtonAriaLabel={t("fieldPresentation.selectionRemove")+" "+item.label}
                    onMouseDown={event => { event.preventDefault(); event.stopPropagation(); }}
                    onClick={event => event.stopPropagation()}
                    onClose={event => {event.stopPropagation(); commit(readSelection().removeKey(item.value));}}>{props.renderLabel?.(item) ?? item.label}</Tag>)}
                  {visibleTags.length < selection.labels.length && <Tag className="c-selection-field__summary" show size="sm">+{selection.labels.length - visibleTags.length}</Tag>}
                </>
              )}
            </span>
          )}
          <input id={props.id} ref={attachField} aria-busy={props.loading || undefined} {...aria} aria-invalid={resolvedInvalid} role="combobox" aria-haspopup={hasPopup} aria-expanded={open}
            aria-controls={controls}
            aria-activedescendant={active}
            aria-autocomplete={searchable ? "list" : "none"} disabled={disabled} readOnly={!searchable || props.readOnly}
            className={[
              "c-selection-field__input",
              (customSelection != null || (!showEditorSelection && selected == null && multi && visibleTags.length > 0)) && "c-selection-field__input--with-value",
            ].filter(Boolean).join(" ")}
            placeholder={customSelection != null ? "" : (!multi && text) || placeholder} {...searchInput.inputProps}
            value={searchable ? searchInput.inputProps.value : multi || customSelection != null ? "" : text}
            onFocus={() => setFocused(true)}
            onBlur={event => {
              setFocused(false);
              props.onBlur?.(event);
              if (!props.inlineEditor && !retainInputValue && query) updateQuery("");
            }}
            onKeyDown={inputKeyDown}/>
        </span>
      </FieldDecorator>
    </div>
  );
  if (showEditorSelection) {
    const items = selection.labels.map(item => ({
      key: typeof item.value + ":" + item.value,
      label: String(item.label),
      disabled: !selection.removable.has(item.value),
      item,
    }));
    return <div className="c-selection-editor c-selection-editor--tree-select c-selection-editor--desktop">
      <SelectedOptions items={items} disabled={!!blocked}
        renderLabel={({item}) => props.renderLabel?.(item) ?? item.label}
        onRemove={({item}) => commit(readSelection().removeKey(item.value))}
        onClear={() => commit(readSelection().clearKeys(), true)}>
        {control}
        {content}
      </SelectedOptions>
    </div>;
  }
  if (props.inlineEditor) return <>{control}{content}</>;
  // The renderer spreads these ref and keyboard callbacks onto its focusable element.
  // oxlint-disable-next-line react/refs
  const reference = props.renderTrigger?.({text, open, triggerProps:{
    ...aria, "aria-invalid": resolvedInvalid, id:props.id, role:"combobox", ref:attachField, onKeyDown:navigate, disabled, onBlur:props.onCustomBlur, "aria-expanded":open,
    "aria-disabled":disabled, "aria-readonly":props.readOnly, "aria-haspopup":hasPopup,
    "aria-controls":controls, "aria-activedescendant":active,
  }}) ?? control;
  return <Trigger placement="bottom-start" popupOffset={4} preventFocus autoFitPopupMinWidth
    {...props.triggerProps} trigger={iconOnly ? "click" : props.triggerProps?.trigger ?? "click"}
    autoFitTransformOrigin defaultOpen={undefined} closeOnClickReference={!searchable} open={open} onOpenChange={request} disabled={disabled || props.readOnly}
    popupContainer={props.popupContainer} content={content}>{reference}</Trigger>;
}
