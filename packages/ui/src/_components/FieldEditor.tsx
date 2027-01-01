"use client";
import { componentSizes, createNamespace, type ComponentSize } from "../_utils/constant";
import { isTabStop } from "../_utils/focusable";
import { usePortalDirection } from "../config-provider/use-portal-direction";
import { useConfig } from "../config-provider/context";
import { allocateZIndex } from "../context/z-index";
import { hasSelectedText } from "./picker-field/open-trigger";
import { IconEdit } from "@cedar-design/icons-react/icon-edit";
import { useI18n } from "../locale/runtime";
import { commonDefault } from "../locale/defaults/common";
import { dialogDefault } from "../locale/defaults/dialog";
import { fieldPresentationDefault } from "../locale/defaults/field-presentation";

const fieldEditorLocale = { ...commonDefault, ...dialogDefault, ...fieldPresentationDefault };
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  useCallback, useContext, useId, useImperativeHandle, useRef, useState,
  type KeyboardEvent as ReactKeyboardEvent, type ReactNode, type Ref, type SyntheticEvent,
} from "react";
import { Loading } from "../loading/Loading";
import { Button } from "../button/Button";
import { inertAttribute } from "../_utils/inert";
import { invokeBeforeHook } from "../_utils/before-hook";
import { EditorDescriptionContext, FormFieldContext, replaceFormDescription } from "../form/context";
import { useThemeScope } from "../theme-provider/ThemeProvider";
import { listenPopupEvents } from "../trigger/popup-click";
import { createPortal } from "react-dom";
function belongsToPanel(event: SyntheticEvent<HTMLElement>) {
  return (event.target as Element).closest?.('[role="dialog"], [role="alertdialog"], dialog') === event.currentTarget;
}

export type EditorEvent = SyntheticEvent<HTMLInputElement> | SyntheticEvent<HTMLButtonElement>;
export type CommitGuard<V> = (payload: { value: V; previousValue: V }, done: (allowed?: boolean) => void,
  context: { signal: AbortSignal; event?: Event }) => void | boolean | Promise<void | boolean>;
export interface EditorOptions<V> {
  openTriggerTarget?:"field"|"icon";
  editMode?: "direct" | "click" | "dblclick";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  popupContainer?: string | HTMLElement | false;
  beforeCommit?: CommitGuard<V>;
  placeholder?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}
export interface FieldEditorHandle { requestOpen(): boolean; focusReference?(): void; focus(): void; blur(): void }
interface FieldEditorProps<V> {
  referenceRef?: (element: HTMLElement | null) => void;
  referenceEvents?: Pick<React.DOMAttributes<HTMLElement>, "onClick" | "onClickCapture" | "onFocus" | "onBlur" | "onKeyDown">;
  onPanelKeyDown?: React.KeyboardEventHandler<HTMLElement>;
  editorRef?: Ref<FieldEditorHandle>;
  focusTarget?: (panel: HTMLElement) => HTMLElement | null;
  onClosed?: () => void;
  options: EditorOptions<V> & { size?: ComponentSize };
  value: V;
  text: ReactNode;
  id: string;
  blocked: boolean;
  referenceAriaDisabled?: React.AriaAttributes["aria-disabled"] | null;
  locked?: boolean;
  referenceLoading?: boolean;
  ownsPopupEvent?: (event:PointerEvent | KeyboardEvent)=>boolean;
  copyValue?: (value: V) => V;
  equal?: (left: V, right: V) => boolean;
  valid?: (draft: V) => boolean;
  normalize?: (draft: V) => V;
  clear?: (draft: V, event: React.MouseEvent<HTMLButtonElement>) => V;
  onStageClear?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  commitClearOnSelection?: boolean;
  publish: (value: V, event: EditorEvent) => void;
  publishSelection?: (value: V, event?: Event) => void;
  restoreRejectedSelection?: boolean;
  confirmOnlyWhenChanged?: boolean;
  confirmOncePerSelection?: boolean;
  publishCandidate?: (value: V, event: Event) => void;
  publishShortcut?: (value: V, event: KeyboardEvent, source: ReactKeyboardEvent<HTMLElement>) => void;
  resetControlOnClose?: boolean;
  guardControlEvents?: boolean;
  renderField: (draft: V, update: (value: V, event?: Event) => void, pending: boolean, confirm: (event: EditorEvent) => void, select: (value: V, event: Event) => void, readDraft: () => V, canInteract: (allowComposition?: boolean) => boolean) => ReactNode;
}

function EditorControl<V>({ renderField, draft, update, pending, confirm, select, readDraft, canInteract }: {
  renderField: FieldEditorProps<V>["renderField"];
  draft: V;
  update: (next: V, event?: Event) => void;
  pending: boolean;
  confirm: (event: EditorEvent) => void;
  select: (value: V, event: Event) => void;
  readDraft: () => V;
  canInteract: (allowComposition?: boolean) => boolean;
}) {
  const parent = useContext(FormFieldContext);
  return (
    <FormFieldContext.Provider
      value={{
        ...parent,
        register: undefined,
        registerEmptyValues: undefined,
        notify: undefined,
        status: undefined,
        feedbackStatus: undefined,
      }}
    >
      {renderField(draft, update, pending, confirm, select, readDraft, canInteract)}
    </FormFieldContext.Provider>
  );
}

type EditorValue = string | number | boolean | null | undefined | object;
function sameEditorValue(left: EditorValue, right: EditorValue) {
  return Object.is(left,right) || Array.isArray(left) && Array.isArray(right) && left.length===right.length && left.every((item,i)=>Object.is(item,right[i]));
}
export function FieldEditor<V extends EditorValue>({ referenceRef, referenceEvents, onPanelKeyDown, editorRef, onClosed, options, value: suppliedValue, text, blocked: blockedByProps, referenceAriaDisabled = blockedByProps, locked = false, referenceLoading, ownsPopupEvent,
  id, publish, publishSelection, restoreRejectedSelection, publishCandidate, confirmOnlyWhenChanged, confirmOncePerSelection, publishShortcut, renderField, normalize, copyValue, clear, onStageClear, commitClearOnSelection, equal = sameEditorValue, valid, focusTarget, resetControlOnClose, guardControlEvents }: FieldEditorProps<V>) {
  const [value,setValue] = useState(suppliedValue);
  if (!equal(value,suppliedValue)) setValue(suppliedValue);
  const { t } = useI18n(fieldEditorLocale);
  const [localOpen, setLocalOpen] = useState(options.defaultOpen ?? false);
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const bindAnchor = useCallback((element: HTMLElement | null) => {
    setAnchor(element);
    referenceRef?.(element);
  }, [referenceRef]);
  const disabledByFieldset = useFieldsetDisabled(anchor);
  const blocked = blockedByProps || disabledByFieldset;
  const open = !blocked && (options.open ?? localOpen);
  const direction = usePortalDirection(anchor);
  const themeScope = useThemeScope();
  const panel = useRef<HTMLElement>(null);
  const preferredFocus = useRef(focusTarget);
  useLayoutEffect(() => { preferredFocus.current = focusTarget; }, [focusTarget]);
  const config = useConfig();
  const { field, size: formSize, registerOpenEditor, validateDraft, clearDraftError, validationMessage, descriptionId, descriptionText } = useContext(FormFieldContext);
  const confirmButton = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(true);
  const panelId = useId();
  const [draft, setDraft] = useState(value);
  const latestDraft = useRef(draft);
  const readDraft = useCallback(() => latestDraft.current, []);
  const writeDraft = useCallback((next: V) => {
    latestDraft.current = next;
    setDraft(next);
  }, []);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const active = useRef<AbortController | null>(null);
  const latestValid = useRef(valid);
  useLayoutEffect(() => { latestValid.current = valid; }, [valid]);
  const settled = useRef(false);
  const published = useRef<{ value: V } | undefined>(undefined);
  const selectionConfirmed = useRef(false);
  const previousValue = useRef(value);
  const previousField = useRef(field);
  const wasOpen = useRef(false);
  const onOpenChange = useRef(options.onOpenChange);
  useLayoutEffect(() => { onOpenChange.current = options.onOpenChange; }, [options.onOpenChange]);
  const composed = useRef(false);
  const [fieldRevision, setFieldRevision] = useState(0);
  const restoreInputIndex = useRef(-1);
  const editableSelector = 'input, textarea, [contenteditable=true], [role="slider"], [role="switch"]';
  const resetControl = useCallback(() => {
    const element = panel.current;
    if (!element) return;
    const controls = Array.from(element.querySelectorAll<HTMLElement>(editableSelector));
    const root = element.getRootNode() as Document | ShadowRoot;
    restoreInputIndex.current = controls.findIndex(control => control === root.activeElement);
    setFieldRevision(revision => revision + 1);
  }, []);
  useLayoutEffect(() => {
    const index = restoreInputIndex.current;
    restoreInputIndex.current = -1;
    if (index >= 0) panel.current?.querySelectorAll<HTMLElement>(editableSelector)[index]?.focus();
  }, [fieldRevision]);
  const doc = trigger?.ownerDocument;
  const editorFocusEvents = useRef(new WeakSet<FocusEvent>());
  const target = options.popupContainer;
  let container = doc?.body;
  if (target && typeof target !== "string") container = target;
  else if (doc && typeof target === "string") {
    try { container = doc.querySelector<HTMLElement>(target) ?? doc.body; }
    catch { container = doc.body; }
  }
  const mounted = trigger !== null;
  const [session, setSession] = useState({ open, value, blocked, field });
  const clearSession = useRef<object | null>(null);
  const clearEnabled = Boolean(clear);
  useLayoutEffect(() => {
    clearSession.current = session.open && !locked && clearEnabled ? {} : null;
    return () => { clearSession.current = null; };
  }, [session, anchor, locked, clearEnabled]);
  const [focusRecovery, setFocusRecovery] = useState<typeof session | null>(null);
  useLayoutEffect(() => { latestDraft.current = draft; }, [draft, session]);
  if (session.open !== open || session.value !== value || session.blocked !== blocked || session.field !== field) {
    setSession({ open, value, blocked, field });
    setDraft(value);
    setError("");
    setPending(false);
  }
  const request = useCallback((next: boolean) => {
    if (next && fieldsetDisablesControl(anchor)) return;
    if (!next && resetControlOnClose) resetControl();
    setLocalOpen(next);
    onOpenChange.current?.(next);
    if (!next) queueMicrotask(() => { settled.current = false; });
  }, [resetControl, resetControlOnClose, anchor]);
  function focusPanel() {
    const surface = panel.current;
    if (!surface) return;
    const candidates = surface.querySelectorAll<HTMLElement>(
      'input:not([type="hidden"]), textarea, [tabindex="0"], button',
    );
    const preferred = preferredFocus.current?.(surface);
    (preferred && isTabStop(preferred) ? preferred : Array.from(candidates).find(isTabStop) ?? surface).focus({ preventScroll: true });
  }
  useImperativeHandle(editorRef, () => ({
    focusReference() {
      trigger?.focus({ preventScroll: true });
    },
    focus() {
      if (blocked || locked || pending || fieldsetDisablesControl(anchor)) return;
      if (!open) request(true);
      else focusPanel();
    },
    blur() {
      const root = (panel.current ?? trigger)?.getRootNode() as Document | ShadowRoot | undefined;
      const active = root?.activeElement;
      if (active && (active === trigger || panel.current?.contains(active))) (active as HTMLElement).blur();
    },
    requestOpen() {
      if (blocked || locked || pending || fieldsetDisablesControl(anchor)) return false;
      if (!open) request(true);
      return true;
    },
  }));
  useLayoutEffect(() => {
    if (!open || !registerOpenEditor) return;
    return registerOpenEditor({
      field,
      focus: focusPanel,
      reset() {
        active.current?.abort();
        active.current = null;
        settled.current = false;
        selectionConfirmed.current = false;
        composed.current = false;
        writeDraft(value);
        setPending(false);
        setError("");
        request(false);
      },
    });
  }, [field, open, registerOpenEditor, request, value, writeDraft]);
  useLayoutEffect(() => {
    settled.current = false;
    const valueChanged = confirmOncePerSelection
      ? !equal(previousValue.current, value)
      : previousValue.current !== value;
    const fieldChanged = previousField.current !== field;
    const replaced = open && (fieldChanged || (valueChanged && (published.current === undefined || !equal(published.current.value, value))));
    if (!open || replaced || blocked) selectionConfirmed.current = false;
    if (replaced && composed.current && panel.current && !resetControlOnClose) {
      // If the owner keeps the dialog open, late native IME events belong to its old field.
      resetControl();
    }
    composed.current = false;
    if (wasOpen.current && (blocked || replaced)) request(false);
    published.current = undefined;
    const closed=wasOpen.current && !open;
    if (closed && restoreFocus.current && !blocked) trigger?.focus({ preventScroll: true });
    restoreFocus.current = true;
    wasOpen.current = open;
    previousValue.current = value;
    previousField.current = field;
    if (closed) onClosed?.();
    return () => {
      active.current?.abort();
      active.current = null;
    };
  }, [open, value, blocked, trigger, field, equal, confirmOncePerSelection, onClosed, request, resetControl, resetControlOnClose]);
  useLayoutEffect(() => {
    if (open && mounted) focusPanel();
  }, [open, mounted, container, trigger]);
  useLayoutEffect(() => {
    if (!focusRecovery) return;
    setFocusRecovery(null);
    if (focusRecovery === session && open && !blocked && !locked && !pending) focusPanel();
  }, [focusRecovery, session, open, blocked, locked, pending]);
  useLayoutEffect(() => {
    if (open && mounted && overlayRef.current) {
      overlayRef.current.style.zIndex = String(allocateZIndex(undefined, 3));
    }
  }, [open, mounted]);
  useLayoutEffect(() => {
    const surface = panel.current;
    const overlayEl = overlayRef.current;
    const view = anchor?.ownerDocument.defaultView;
    if (!open || !anchor || !surface || !overlayEl || !view) return;
    function place() {
      if (!anchor || !surface || !overlayEl || !view) return;
      const rect = anchor.getBoundingClientRect();
      const style = view.getComputedStyle(anchor);
      const metric = (name: string, fallback: number) =>
        parseFloat(style.getPropertyValue("--c-field-presentation-" + name)) || fallback;
      const margin = metric("editor-edge-gap", 8);
      const width = Math.max(0, Math.min(view.innerWidth - margin * 2,
        Math.max(rect.width + metric("editor-action-width", 88), metric("min-width", 280))));
      overlayEl.style.width = width + "px";
      const height = surface.getBoundingClientRect().height || rect.height;
      const left = direction === "rtl" ? rect.right - width : rect.left;
      overlayEl.style.left = Math.max(margin, Math.min(left, view.innerWidth - width - margin)) + "px";
      overlayEl.style.top = Math.max(margin, Math.min(rect.top, view.innerHeight - height - margin)) + "px";
    }
    place();
    const observer = view.ResizeObserver && new view.ResizeObserver(place);
    observer?.observe(anchor);
    observer?.observe(surface);
    view.addEventListener("resize", place);
    view.addEventListener("scroll", place, true);
    return () => {
      observer?.disconnect();
      view.removeEventListener("resize", place);
      view.removeEventListener("scroll", place, true);
    };
  }, [open, mounted, container, anchor, direction]);
  useLayoutEffect(() => {
    if (!open || !doc) return;
    function outside(path: EventTarget[]) {
      if (panel.current && path.includes(panel.current)) return;
      if (trigger?.parentElement && path.includes(trigger.parentElement)) return;
      if (active.current || settled.current || composed.current) return;
      const button = confirmButton.current;
      if (publishSelection || (confirmOnlyWhenChanged && !button)) {
        restoreFocus.current = false;
        settled.current = true;
        request(false);
      } else if (button && !button.disabled) {
        restoreFocus.current = false;
        button.click();
      }
    }
    const elements = [trigger, panel.current];
    const unbindPointer = listenPopupEvents("pointerdown", [doc], elements, (event, path) => {
      if (!ownsPopupEvent?.(event)) outside(path);
    });
    const unbindFocus = listenPopupEvents("focusin", [doc], elements, (event, path) => {
      if (!editorFocusEvents.current.has(event)) outside(path);
    }, false);
    return () => {
      unbindPointer();
      unbindFocus();
    };
  }, [open, doc, trigger, container, publishSelection, confirmOnlyWhenChanged, ownsPopupEvent, request]);
  function commitShortcut(event: ReactKeyboardEvent<HTMLElement>) {
    if (!publishShortcut || event.defaultPrevented || event.key !== "Enter" || !(event.ctrlKey || event.metaKey) ||
      event.keyCode === 229 || event.nativeEvent.isComposing || composed.current) return;
    event.preventDefault();
    if ((event.target as Element).tagName === "TEXTAREA") event.stopPropagation();
    void commit(next => publishShortcut(next, event.nativeEvent, event), latestDraft.current, event.nativeEvent);
  }
  function canInteract(allowComposition = false) {
    return open && !locked && !fieldsetDisablesControl(anchor) && !active.current && !settled.current && (allowComposition || !composed.current);
  }
  function confirm(event: EditorEvent) {
    return commit(next => publish(next, event), latestDraft.current, event.nativeEvent);
  }
  async function commit(notify: (next: V, event?: Event) => void, candidate: V, event?: Event, restoreOnReject = false) {
    if (!canInteract() ||
      (confirmOncePerSelection && selectionConfirmed.current)) return;
    const normalized = normalize ? normalize(candidate) : candidate;
    function restoreDraft() {
      if (restoreOnReject && !settled.current && equal(latestDraft.current, candidate)) {
        writeDraft(copyValue ? copyValue(value) : value);
      }
    }
    if (valid && !valid(normalized)) {
      restoreDraft();
      return;
    }
    const changed = !equal(normalized,value);
    const next = copyValue ? copyValue(normalized) : normalized;
    let validatedWith = valid;
    function stillValid() {
      if (fieldsetDisablesControl(anchor)) {
        controller.abort();
        return false;
      }
      const current = latestValid.current;
      if (current === validatedWith) return true;
      validatedWith = current;
      return current?.(next) !== false;
    }
    const controller = new AbortController();
    const outside = !restoreFocus.current;
    let saved = false;
    active.current = controller;
    setError("");
    try {
      const guard = options.beforeCommit;
      if (validateDraft) {
        setPending(true);
        const valid = await validateDraft(next, controller.signal);
        if (!valid || controller.signal.aborted || !stillValid()) return;
      }
      if (guard && changed) {
        setPending(true);
        const context = { signal: controller.signal, event };
        const allowed = await invokeBeforeHook(done => guard({ value: next, previousValue: copyValue ? copyValue(value) : value }, done, context), context);
        if (!allowed || controller.signal.aborted) return;
      }
      if (!stillValid()) return;
      settled.current = true;
      selectionConfirmed.current = true;
      if (changed) {
        published.current = {value:next};
        notify(next, event);
      }
      request(false);
      saved = true;
    } catch (reason) {
      if (!controller.signal.aborted) setError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      if (!controller.signal.aborted) {
        active.current = null;
        setPending(false);
        if (!saved) {
          restoreDraft();
          restoreFocus.current = true;
          if (outside) setFocusRecovery(session);
        }
      }
    }
  }
  function cancel() {
    if (!locked && !active.current && !settled.current) {
      settled.current = true;
      if (composed.current && !resetControlOnClose) resetControl();
      composed.current = false;
      clearDraftError?.();
      request(false);
    }
  }
  const label = options["aria-label"] ?? options.placeholder;
  const labelledBy = options["aria-labelledby"];
  const description = options["aria-describedby"];
  const localDescription = descriptionId && descriptionText && target !== false && trigger && container &&
    trigger.getRootNode() !== container.getRootNode()
    ? { sourceId: descriptionId, localId: panelId + "-form-description" }
    : undefined;
  const panelDescription = localDescription ? replaceFormDescription(description, localDescription) : description;
  const editorError = error || validationMessage;
  function guardEditorControlEvent(event: React.SyntheticEvent) {
    if (canInteract(true) || ("key" in event && event.key === "Tab")) return;
    event.preventDefault();
    event.stopPropagation();
  }
  const controlEvents = guardControlEvents ? {
    onClickCapture: guardEditorControlEvent,
    onPointerDownCapture: guardEditorControlEvent,
    onKeyDownCapture: guardEditorControlEvent,
    onKeyUpCapture: guardEditorControlEvent,
    onMouseMoveCapture: guardEditorControlEvent,
  } : undefined;
  const { n } = createNamespace("field-presentation", config.prefixCls);
  const editor = open && mounted ? (
    <div {...themeScope} ref={overlayRef} dir={direction} className={n("overlay")} style={themeScope?.style}>
      <section ref={panel} id={panelId} role="dialog" tabIndex={-1} aria-label={label || t("fieldPresentation.edit")}
        aria-labelledby={labelledBy} aria-describedby={panelDescription} aria-busy={locked || pending || undefined}
        className={n("panel") + " " + n("panel--compact")}
        onFocusCapture={event => { editorFocusEvents.current.add(event.nativeEvent); }}
        onKeyDownCapture={event => {
          if (!belongsToPanel(event)) return;
          if (ownsPopupEvent?.(event.nativeEvent)) return;
          onPanelKeyDown?.(event);
          // Multiline controls handle their user's key listener before committing in the bubble phase.
          if ((event.target as Element).tagName !== "TEXTAREA") commitShortcut(event);
        }}
        onCompositionStartCapture={event => { if (belongsToPanel(event) && canInteract(true)) composed.current = true; }}
        onCompositionEndCapture={event => { if (belongsToPanel(event)) composed.current = false; }}
        onKeyDown={event => {
          if (!belongsToPanel(event)) return;
          if (ownsPopupEvent?.(event.nativeEvent)) return;
          if ((event.target as Element).tagName === "TEXTAREA") commitShortcut(event);
          if (event.key === "Escape") {
            event.stopPropagation();
            if (event.defaultPrevented || event.keyCode === 229 || event.nativeEvent.isComposing || composed.current || pending) return;
            event.preventDefault();
            cancel();
          }
        }}>
        {localDescription && <span id={localDescription.localId} hidden>{descriptionText}</span>}
        <EditorDescriptionContext.Provider value={localDescription}>
          <div className={n("body")} {...(pending ? inertAttribute : {})} {...controlEvents}>
            <EditorControl key={fieldRevision} renderField={renderField} draft={draft} readDraft={readDraft} canInteract={canInteract} pending={pending} confirm={confirm} select={(candidate,event) => {
              if (publishCandidate) void commit(next => publishCandidate(next, event), candidate, event);
            }} update={(next, event) => {
              if (!active.current && !settled.current && !fieldsetDisablesControl(anchor)) {
                selectionConfirmed.current = false;
                writeDraft(next); setError("");
                if (publishSelection) void commit(publishSelection, next, event, restoreRejectedSelection);
              }
            }}/>
          </div>
        </EditorDescriptionContext.Provider>
        {editorError && <p role="alert" className={n("error")}>{editorError}</p>}
        <footer className={n("footer")}>
          <div className={n("auxiliary")} />
          {clear && <Button component="button" htmlType="button" variant="text" onMouseDown={event => event.preventDefault()} disabled={locked || pending} onClick={event => {
            const owner = clearSession.current;
            if (!owner || !canInteract()) return;
            const draft = latestDraft.current;
            const next = clear(draft, event);
            const stillOwnsClear = () => clearSession.current === owner && canInteract() && Object.is(latestDraft.current, draft);
            if (!stillOwnsClear()) return;
            onStageClear?.(event);
            if (!stillOwnsClear()) return;
            selectionConfirmed.current = false;
            writeDraft(next);
            setError("");
            if (commitClearOnSelection && publishSelection) void commit(publishSelection, next, event.nativeEvent);
          }}>
            {t("common.clear")}
          </Button>}
          <button type="button" className={n("close")} aria-label={t("dialog.cancelButtonText")} disabled={locked || pending} onMouseDown={event => event.preventDefault()} onClick={cancel}>×</button>
          {!publishSelection && (!confirmOnlyWhenChanged || !equal(draft,value)) && (
            <Button ref={confirmButton} component="button" htmlType="button" status="primary" loading={pending}
              disabled={locked || (valid && !valid(draft))} onMouseDown={event => event.preventDefault()} onClick={confirm}>
              <span className={n("confirm-icon")} aria-hidden="true" />
              <span className={n("sr-only")}>{t("dialog.confirmButtonText")}</span>
            </Button>
          )}
        </footer>
      </section>
    </div>
  ) : null;
  const referenceSize = componentSizes.find(size => size === options.size) ?? formSize ?? config.size ?? "md";
  const referenceClass = [n("reference"), n("reference--size-" + referenceSize)].join(" ");
  const iconOnly=options.openTriggerTarget==="icon";
  const editText=t("fieldPresentation.edit");
  const actionId=panelId+"-action";
  const referenceDisabled = blocked || pending;
  return <>
    <div ref={bindAnchor} className={n("reference-group")} aria-busy={referenceLoading || pending || undefined}
      title={blocked ? undefined : t(options.editMode === "dblclick" ? "fieldPresentation.doubleClickEdit" : "fieldPresentation.clickEdit")}>
    {iconOnly ? blocked ? <output id={id} role="textbox" aria-readonly="true" aria-disabled={disabledByFieldset ? true : referenceAriaDisabled ?? undefined}
      aria-label={label} aria-labelledby={labelledBy} aria-describedby={description} className={[referenceClass, n("reference--icon"), !text && n("reference-placeholder")].filter(Boolean).join(" ")}>
      {text || options.placeholder || "—"}</output> : <div className={[referenceClass, n("reference--icon"), !text && n("reference-placeholder")].filter(Boolean).join(" ")}>{text || options.placeholder || "—"}</div> : <div ref={setTrigger} id={open ? undefined : id} role="button"
      tabIndex={referenceDisabled ? undefined : 0} aria-disabled={referenceDisabled ? true : undefined}
      data-field-reference={options.editMode ?? "click"}
      className={referenceClass} aria-label={label}
      aria-labelledby={labelledBy} aria-describedby={description} aria-haspopup="dialog"
      aria-expanded={open} aria-controls={open ? panelId : undefined}
      onClickCapture={referenceEvents?.onClickCapture}
      onFocus={referenceEvents?.onFocus} onBlur={referenceEvents?.onBlur}
      onClick={event => {
        referenceEvents?.onClick?.(event);
        if (referenceDisabled || open || options.editMode !== "click") return;
        if (event.detail < 2 && hasSelectedText(event.currentTarget)) return;
        request(true);
      }}
      onDoubleClick={event => {
        if (referenceDisabled || open || options.editMode !== "dblclick") return;
        const selection = event.currentTarget.ownerDocument.getSelection();
        if (selection && !selection.isCollapsed && selection.containsNode(event.currentTarget, true)) {
          selection.removeAllRanges();
        }
        request(true);
      }}
      onKeyDown={event => {
        referenceEvents?.onKeyDown?.(event);
        if (referenceDisabled || event.defaultPrevented) return;
        if (event.key === "Enter" || event.key === " " || event.key === "F2") {
          event.preventDefault();
          if (!open) request(true);
        }
      }}><span className={!text ? n("reference-placeholder") : undefined}>{text || options.placeholder || "—"}</span></div>}
    {(referenceLoading || pending) && <Loading size="sm" className="c-pending-feedback" aria-busy="true"/>}
    {!blocked && <button type="button" ref={iconOnly ? setTrigger : undefined} id={iconOnly && !open ? id : undefined}
      className={n("edit")} title={editText} disabled={locked || pending} aria-label={label ? editText+"："+label : editText}
      aria-labelledby={labelledBy?.trim() ? actionId+" "+labelledBy : undefined}
      aria-describedby={description} aria-haspopup={iconOnly ? "dialog" : undefined}
      aria-expanded={iconOnly ? open : undefined} aria-controls={iconOnly && open ? panelId : undefined}
      onFocus={iconOnly ? referenceEvents?.onFocus : undefined}
      onBlur={iconOnly ? referenceEvents?.onBlur : undefined}
      onKeyDown={iconOnly ? event => {
        referenceEvents?.onKeyDown?.(event);
        if (!event.defaultPrevented && event.key === "F2" && !open) { event.preventDefault(); request(true); }
      } : undefined}
      onDoubleClick={event => event.stopPropagation()}
      onClick={event => { event.stopPropagation(); if (!open) request(true); }}>
      {labelledBy?.trim() && <span id={actionId} className={n("sr-only")}>{editText}</span>}
      <IconEdit />
    </button>}
    </div>
    {editor && (target === false || !container ? editor : createPortal(editor, container))}
  </>;
}
