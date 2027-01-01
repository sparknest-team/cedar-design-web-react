"use client";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";
import { IconLocation } from "@cedar-design/icons-react";
import { IconEdit } from "@cedar-design/icons-react/icon-edit";
import { fieldReadClass } from "../_components/field-edit-mode";
import { hasSelectedText } from "../_components/picker-field/open-trigger";
import { invokeBeforeHook } from "../_utils/before-hook";
import { createNamespace } from "../_utils/constant";
import { fieldsetDisablesControl, useFieldsetDisabled } from "../_utils/use-fieldset-disabled";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { useConfig } from "../config-provider/context";
import { Dialog } from "../dialog";
import { FieldDecorator } from "../field-decorator";
import {
  FormFieldContext,
  useFieldEmptyValues,
  useFormErrorDescription,
  useFormField,
} from "../form/context";
import { useInputGroup } from "../input/context";
import { Loading } from "../loading/Loading";
import { commonDefault } from "../locale/defaults/common";
import { dialogDefault } from "../locale/defaults/dialog";
import { fieldPresentationDefault } from "../locale/defaults/field-presentation";
import { mapDefault } from "../locale/defaults/map";
import { useI18n } from "../locale/runtime";
import { MapDialogFooter } from "./components/MapDialogFooter";
import { pickForwardedMapProps, pickPopupProps } from "./core/config";
import {
  buildClearedMapValue,
  formatMapDisplayText,
  isMapValueEmpty,
  isSameCoordinate,
  mergeDefinedFields,
  mergeScopedPoiFields,
  needsDisplayBackfill,
  readCoordinates,
  resolvePoiAlias,
  resolvePoiScope,
} from "./core/value-model";
import {
  joinClasses as classes,
  MapGeocodingBusyContext,
  useLatest,
  useMapDefaultsSnapshot,
} from "./hooks/defaults";
import { useMapGeocode } from "./hooks/use-map-geocode";
import { useMapValue } from "./hooks/use-map-value";
import { MapView } from "./MapView";
import { mapSelectProps } from "./props";
import type {
  MapSelectInstance,
  MapSelectProps,
  MapSelectReadSlotProps,
  MapValue,
  MapVendor,
} from "./types";

const mapSelectLocale = { ...commonDefault, ...dialogDefault, ...fieldPresentationDefault, ...mapDefault };
const DIALOG_OWNED_KEYS = new Set([
  "open",
  "beforeClose",
  "confirmButtonDisabled",
  "confirmButtonLoading",
  "onOpenChange",
  "onCancel",
  "className",
  "popupContainer",
]);

const MapSelectControl = forwardRef<MapSelectInstance, MapSelectProps>(function MapSelect(
  props,
  ref,
) {
  const {
    value: controlledValue,
    defaultValue,
    size,
    variant,
    status,
    disabled,
    readOnly,
    readPretty,
    editMode,
    placeholder,
    clearable = false,
    emptyValue,
    emptyValues,
    emptyText,
    loading = false,
    loadingMode = "default",
    beforeCommit,
    open: controlledOpen,
    defaultOpen = false,
    popupContainer,
    mapStyle = { height: 360 },
    popupProps,
    name,
    prefix,
    suffix,
    loadingIcon,
    renderClearIcon,
    renderRead,
    onChange,
    onInit,
    onStatusChange,
    onSearch,
    onLoadError,
    onClick,
    onMoveEnd,
    onZoomEnd,
    onTilesLoaded,
    onLocate,
    onLocateError,
    onFullscreenChange,
    onOpenChange,
    onClear,
    onFocus,
    onBlur,
    className,
    style,
    id,
    vendor,
    adcodeResolver,
    geocoder,
    fields,
    fieldNames,
    showName,
  } = props;

  // Strip Map-owned keys so restAttrs only forwards DOM/ARIA attributes to the trigger.
  const restAttrs: Record<string, any> = {};
  const knownKeys = new Set([
    ...Object.keys(mapSelectProps),
    "onChange", "onInit", "onStatusChange", "onSearch", "onLoadError", "onClick",
    "onMoveEnd", "onZoomEnd", "onTilesLoaded", "onLocate", "onLocateError",
    "onFullscreenChange", "onOpenChange", "onClear", "onFocus", "onBlur",
    "className", "style", "id", "prefix", "suffix", "loadingIcon", "renderClearIcon", "renderRead",
  ]);
  for (const [k, v] of Object.entries(props)) {
    if (!knownKeys.has(k)) restAttrs[k] = v;
  }

  const config = useConfig();
  const { n } = createNamespace("map-select", config.prefixCls);
  const { t } = useI18n(mapSelectLocale);
  const { settings, controlId } = useFormField(id);
  useFieldEmptyValues(settings, emptyValues);
  const { describe } = useFormErrorDescription();
  const mergedGroup = useInputGroup({ size, variant, status, disabled, readOnly });

  const mergedDisabled = Boolean(mergedGroup.disabled);
  const mergedReadonly = Boolean(mergedGroup.readOnly);
  const mergedReadPretty = Boolean(readPretty ?? settings.readPretty);
  const mergedEditMode = editMode ?? settings.editMode ?? "direct";
  const isBlocked = mergedDisabled || mergedReadonly || mergedReadPretty;

  const mapDefaults = useMapDefaultsSnapshot();
  const effectiveVendor: MapVendor = vendor ?? mapDefaults.vendor ?? "amap";
  const effectiveAdcodeResolver = adcodeResolver ?? mapDefaults.adcodeResolver;
  const effectiveGeocoder = geocoder ?? mapDefaults.geocoder;
  const alias = useMemo(() => resolvePoiAlias(fieldNames ?? mapDefaults.fieldNames), [fieldNames, mapDefaults.fieldNames]);
  const scope = useMemo(() => resolvePoiScope(fields ?? mapDefaults.fields), [fields, mapDefaults.fields]);

  const valueState = useMapValue({
    componentName: "MapSelect",
    controlledValue,
    defaultValue,
    scope,
    alias,
    hasOnChange: onChange !== undefined,
    disabled: mergedDisabled,
    readOnly: mergedReadonly,
    readPretty: mergedReadPretty,
  });

  const [localOpen, setLocalOpen] = useState(Boolean(defaultOpen));
  const dialogOpen = !isBlocked && Boolean(controlledOpen ?? localOpen);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [groupEl, setGroupEl] = useState<HTMLDivElement | null>(null);
  const disabledByFieldset = useFieldsetDisabled(groupEl);
  const [focused, setFocused] = useState(false);
  const [resolvedDisplay, setResolvedDisplay] = useState<MapValue | null>(null);
  const effectiveDisplayValue = useMemo<MapValue | null>(() => {
    const val = valueState.currentValue;
    if (!val || !resolvedDisplay) return val;
    const curCoords = readCoordinates(val, alias);
    const cachedCoords = readCoordinates(resolvedDisplay, alias);
    if (curCoords && cachedCoords && isSameCoordinate(curCoords, cachedCoords)) {
      return mergeScopedPoiFields({ target: val, origin: resolvedDisplay, scope, alias, onlyMissing: true });
    }
    return val;
  }, [valueState.currentValue, resolvedDisplay, scope, alias]);

  const [sessionInitialDraft, setSessionInitialDraft] = useState<MapValue>(() =>
    effectiveDisplayValue ? mergeDefinedFields(effectiveDisplayValue) : {},
  );
  const draftRef = useRef<MapValue>(sessionInitialDraft);
  const [hasDraftSelection, setHasDraftSelection] = useState(() => !isMapValueEmpty(sessionInitialDraft, alias));
  const [mapSessionKey, setMapSessionKey] = useState(0);
  const [dialogGeocoding, setDialogGeocoding] = useState(false);
  const [commitPending, setCommitPending] = useState(false);
  const commitAbortRef = useRef<AbortController | undefined>(undefined);
  const attemptedResolveKeyRef = useRef("");

  // Single-source open session reset when dialogOpen transitions false -> true.
  const [prevDialogOpen, setPrevDialogOpen] = useState(dialogOpen);
  if (dialogOpen !== prevDialogOpen) {
    setPrevDialogOpen(dialogOpen);
    if (dialogOpen) {
      const initialDraft = effectiveDisplayValue ? mergeDefinedFields(effectiveDisplayValue) : {};
      setSessionInitialDraft(initialDraft);
      setHasDraftSelection(!isMapValueEmpty(initialDraft, alias));
      setDialogGeocoding(false);
    } else {
      setDialogGeocoding(false);
    }
  }
  useEffect(() => {
    draftRef.current = sessionInitialDraft;
  }, [sessionInitialDraft]);

  const latest = useLatest({
    currentValue: valueState.currentValue,
    alias,
    scope,
    isBlocked,
    loading,
    commitPending,
    dialogOpen,
    controlledOpen,
    settings,
    onChange,
    onLoadError,
    onOpenChange,
  });

  const geocode = useMapGeocode({
    alias,
    scope,
    vendor: effectiveVendor,
    geocoder: effectiveGeocoder,
    adcodeResolver: effectiveAdcodeResolver,
    showName: Boolean(showName),
    onError: error => latest.current.onLoadError?.(error, "geocoder"),
  });

  const setOpen = useCallback((next: boolean) => {
    const st = latest.current;
    if (next && (st.isBlocked || st.loading || st.commitPending)) return;
    if (next === st.dialogOpen) return;
    if (st.controlledOpen === undefined) setLocalOpen(next);
    st.onOpenChange?.(next);
  }, [latest]);

  const { cancel: cancelGeocode } = geocode;
  const { commitLocal } = valueState;

  useEffect(() => {
    if (dialogOpen) cancelGeocode(true);
  }, [dialogOpen, cancelGeocode]);

  const wasOpenRef = useRef(dialogOpen);
  useEffect(() => {
    const closed = wasOpenRef.current && !dialogOpen;
    wasOpenRef.current = dialogOpen;
    if (closed && !isBlocked) triggerRef.current?.focus({ preventScroll: true });
  }, [dialogOpen, isBlocked]);

  const registerOpenEditor = settings.registerOpenEditor;
  const fieldName = settings.field;
  useEffect(() => {
    if (!dialogOpen || !registerOpenEditor) return;
    return registerOpenEditor({
      field: fieldName,
      focus: () => triggerRef.current?.focus({ preventScroll: true }),
      reset: () => setOpen(false),
    });
  }, [dialogOpen, registerOpenEditor, fieldName, setOpen]);

  useEffect(() => {
    if (isBlocked && controlledOpen) onOpenChange?.(false);
  }, [isBlocked, controlledOpen, onOpenChange]);

  useImperativeHandle(ref, () => ({
    focus: () => triggerRef.current?.focus(),
    blur: () => triggerRef.current?.blur(),
    open: () => setOpen(true),
    close: () => setOpen(false),
  }), [setOpen]);

  const coords = readCoordinates(valueState.currentValue, alias);
  const coordKey = coords ? `${coords[0]},${coords[1]}` : "";
  const shouldBackfill = Boolean(
    !dialogOpen && valueState.currentValue && effectiveGeocoder && coords &&
      needsDisplayBackfill(effectiveDisplayValue, scope, alias, Boolean(showName)),
  );
  const attemptKey = shouldBackfill && coords ? `${effectiveVendor}:${coordKey}:${Boolean(showName)}` : "";

  useEffect(() => {
    if (!coordKey || !effectiveGeocoder) attemptedResolveKeyRef.current = "";
  }, [coordKey, effectiveGeocoder]);

  useEffect(() => {
    if (!shouldBackfill || !attemptKey || attemptedResolveKeyRef.current === attemptKey) return;
    attemptedResolveKeyRef.current = attemptKey;
    void geocode.resolveDisplayBackfill(
      effectiveDisplayValue,
      resolved => {
        if (!latest.current.dialogOpen) setResolvedDisplay(resolved);
      },
      () => latest.current.currentValue,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldBackfill, attemptKey]);

  useEffect(() => () => commitAbortRef.current?.abort(), []);

  const isEmpty = useMemo(
    () => isMapValueEmpty(valueState.currentValue, alias, emptyValues ?? settings.emptyValues),
    [valueState.currentValue, alias, emptyValues, settings.emptyValues],
  );
  const displayText = useMemo(
    () => (isEmpty ? "" : formatMapDisplayText(effectiveDisplayValue, alias, Boolean(showName))),
    [isEmpty, effectiveDisplayValue, alias, showName],
  );
  const readText = isEmpty ? (emptyText ?? settings.emptyText) || "-" : displayText || "-";
  const readScope = useMemo<MapSelectReadSlotProps>(() => ({
    value: valueState.currentValue,
    text: readText,
    address: String(effectiveDisplayValue?.[alias.address] ?? ""),
    name: String(effectiveDisplayValue?.[alias.name] ?? ""),
    coordinates: readCoordinates(effectiveDisplayValue, alias),
  }), [valueState.currentValue, effectiveDisplayValue, readText, alias]);

  const commitUserValue = useCallback((nextValue: MapValue | null, scopedValue: MapValue, fullValue: MapValue) => {
    commitLocal(nextValue);
    latest.current.onChange?.(nextValue === null ? null : scopedValue, fullValue);
    latest.current.settings.notify?.("change");
  }, [commitLocal, latest]);

  const handleConfirm = async (): Promise<boolean> => {
    if (isBlocked || dialogGeocoding || commitPending || isMapValueEmpty(draftRef.current, alias)) return false;
    const committed = valueState.buildCommit(draftRef.current);
    commitAbortRef.current?.abort();
    const controller = new AbortController();
    commitAbortRef.current = controller;
    setCommitPending(true);
    try {
      if (settings.validateDraft && !(await settings.validateDraft(committed.value, controller.signal))) return false;
      if (controller.signal.aborted) return false;
      if (beforeCommit) {
        const allowed = await invokeBeforeHook(
          done => beforeCommit({ value: committed.value, previousValue: valueState.currentValue }, done, { signal: controller.signal }),
          { signal: controller.signal },
        );
        if (controller.signal.aborted || !allowed) return false;
      }
      setOpen(false);
      commitUserValue(committed.value, committed.scoped, committed.full);
      return true;
    } finally {
      if (commitAbortRef.current === controller) {
        commitAbortRef.current = undefined;
        setCommitPending(false);
      }
    }
  };

  const handleClear = (event?: SyntheticEvent<HTMLButtonElement>) => {
    event?.stopPropagation();
    if (isBlocked || loading || commitPending) return;
    geocode.cancel(true);
    attemptedResolveKeyRef.current = "";
    setResolvedDisplay(null);
    const fallbackCleared = buildClearedMapValue(valueState.currentValue, scope, alias);
    const resolved = emptyValue !== undefined ? (typeof emptyValue === "function" ? emptyValue() : emptyValue) : fallbackCleared;
    const nextDraft = resolved && typeof resolved === "object" ? mergeDefinedFields(resolved) : {};
    draftRef.current = nextDraft;
    setSessionInitialDraft(nextDraft);
    setHasDraftSelection(!isMapValueEmpty(nextDraft, alias));
    commitUserValue(resolved, resolved ?? {}, nextDraft);
    onClear?.();
  };

  const handleDialogClear = (event?: SyntheticEvent<HTMLButtonElement>) => {
    if (isBlocked || dialogGeocoding || commitPending || (!hasDraftSelection && isEmpty)) return;
    if (isEmpty) {
      draftRef.current = {};
      setSessionInitialDraft({});
      setHasDraftSelection(false);
      setMapSessionKey(k => k + 1);
      return;
    }
    handleClear(event);
    setOpen(false);
  };

  const busy = Boolean(loading || geocode.isGeocoding || commitPending);
  if (mergedReadPretty) {
    return (
      <div className={classes(n(), n("--read-pretty"), "c-field-presentation-host", className)} style={style}>
        <div {...restAttrs} id={controlId} className={fieldReadClass(mergedGroup.size, settings.size, config)} aria-busy={busy || undefined}>
          {renderRead ? renderRead(readScope) : readText}
        </div>
      </div>
    );
  }

  const placeholderText = placeholder ?? t("common.placeholderSelect");
  const labelledBy = restAttrs["aria-labelledby"] ?? (restAttrs["aria-label"] == null ? settings.labelId : undefined);
  const describedBy = describe(restAttrs["aria-describedby"]);
  const isReferenceMode = mergedEditMode !== "direct";
  const referenceDisabled = mergedDisabled || mergedReadonly || commitPending || disabledByFieldset;
  const resolvedSize = mergedGroup.size ?? settings.size ?? config.size ?? "md";
  const forwardedMapProps = pickForwardedMapProps(props);
  const openFromReference = () => {
    if (!referenceDisabled && !fieldsetDisablesControl(groupEl)) setOpen(true);
  };

  return (
    <>
      {isReferenceMode ? (
        <div className={classes(n(), n(`--${mergedEditMode}`), "c-field-presentation-host", className)} style={style}>
          <div
            ref={setGroupEl}
            className="c-field-presentation__reference-group"
            aria-busy={busy || undefined}
            title={referenceDisabled ? undefined : t(mergedEditMode === "dblclick" ? "fieldPresentation.doubleClickEdit" : "fieldPresentation.clickEdit")}
          >
            <div
              {...restAttrs}
              ref={triggerRef}
              id={dialogOpen ? undefined : controlId}
              role="button"
              tabIndex={referenceDisabled ? undefined : (restAttrs.tabIndex ?? 0)}
              aria-disabled={referenceDisabled ? "true" : undefined}
              className={classes("c-field-presentation__reference", `c-field-presentation__reference--size-${resolvedSize}`, n("trigger"), [!displayText, n("trigger--placeholder")])}
              aria-label={labelledBy ? undefined : (restAttrs["aria-label"] ?? placeholderText)}
              aria-labelledby={labelledBy}
              aria-describedby={describedBy}
              aria-expanded={dialogOpen}
              aria-haspopup="dialog"
              data-field-reference={mergedEditMode}
              onFocus={event => { setFocused(!isBlocked); onFocus?.(event); settings.notify?.("focus"); }}
              onBlur={event => { setFocused(false); onBlur?.(event); settings.notify?.("blur"); }}
              onClick={event => {
                if (mergedEditMode === "click" && !referenceDisabled && !(event.detail < 2 && hasSelectedText(event.currentTarget))) openFromReference();
              }}
              onDoubleClick={event => {
                restAttrs.onDoubleClick?.(event);
                if (mergedEditMode !== "dblclick" || referenceDisabled) return;
                const sel = event.currentTarget.ownerDocument.getSelection();
                if (sel && !sel.isCollapsed && sel.containsNode(event.currentTarget, true)) sel.removeAllRanges();
                openFromReference();
              }}
              onKeyDown={event => {
                restAttrs.onKeyDown?.(event);
                if (!referenceDisabled && !event.defaultPrevented && !event.nativeEvent.isComposing && (event.key === "Enter" || event.key === " " || event.key === "F2")) {
                  event.preventDefault();
                  openFromReference();
                }
              }}
            >
              <span className={!displayText ? "c-field-presentation__reference-placeholder" : undefined}>{displayText || placeholderText || "—"}</span>
            </div>
            {busy ? <span className="c-pending-feedback" aria-busy="true"><Loading size="sm" /></span> : null}
            {!referenceDisabled ? (
              <button
                type="button"
                className="c-field-presentation__edit"
                aria-label={labelledBy ? undefined : `${t("fieldPresentation.edit")}：${restAttrs["aria-label"] ?? placeholderText}`}
                aria-describedby={describedBy}
                title={t("fieldPresentation.edit")}
                onClick={event => { event.stopPropagation(); openFromReference(); }}
                onDoubleClick={event => event.stopPropagation()}
              >
                <IconEdit aria-hidden="true" />
              </button>
            ) : null}
          </div>
          {name ? <input type="hidden" name={name} value={displayText} /> : null}
        </div>
      ) : (
        <FieldDecorator
          className={classes(n(), className)}
          style={style}
          value={displayText}
          size={mergedGroup.size}
          variant={mergedGroup.variant}
          status={mergedGroup.status}
          disabled={mergedDisabled}
          readOnly={mergedReadonly}
          focused={!isBlocked && (focused || dialogOpen)}
          loading={busy}
          loadingMode={loadingMode}
          clearable={clearable && !isEmpty}
          cursor={mergedDisabled || mergedReadonly ? undefined : "pointer"}
          prefix={prefix}
          suffix={suffix ?? <IconLocation className={n("icon")} aria-hidden="true" />}
          loadingIcon={loadingIcon}
          renderClearIcon={renderClearIcon ? () => renderClearIcon() : undefined}
          onClear={handleClear}
          onClick={() => setOpen(true)}
        >
          <div
            {...restAttrs}
            ref={triggerRef}
            id={controlId}
            role="button"
            tabIndex={mergedDisabled ? -1 : (restAttrs.tabIndex ?? 0)}
            className={classes(n("trigger"), [!displayText, n("trigger--placeholder")])}
            aria-haspopup="dialog"
            aria-expanded={dialogOpen}
            aria-disabled={mergedDisabled || mergedReadonly || busy || undefined}
            aria-invalid={restAttrs["aria-invalid"] ?? (mergedGroup.status === "danger" ? true : undefined)}
            aria-label={labelledBy ? undefined : (restAttrs["aria-label"] ?? placeholderText)}
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
            onFocus={event => { setFocused(!isBlocked); onFocus?.(event); settings.notify?.("focus"); }}
            onBlur={event => { setFocused(false); onBlur?.(event); settings.notify?.("blur"); }}
            onKeyDown={event => {
              restAttrs.onKeyDown?.(event);
              if (!event.defaultPrevented && !event.nativeEvent.isComposing && (event.key === "Enter" || event.key === " ")) {
                event.preventDefault();
                setOpen(true);
              }
            }}
          >
            <span className={n("value")}>{displayText || placeholderText}</span>
            {name ? <input type="hidden" name={name} value={displayText} /> : null}
          </div>
        </FieldDecorator>
      )}

      <FormFieldContext.Provider value={{}}>
        <Dialog
          title={t("map.title")}
          width="880px"
          unmountOnClose
          {...pickPopupProps(popupProps, DIALOG_OWNED_KEYS)}
          className={classes(n("dialog"), popupProps?.className)}
          open={dialogOpen}
          popupContainer={popupContainer !== undefined ? popupContainer : popupProps?.popupContainer}
          confirmButtonLoading={commitPending}
          confirmButtonDisabled={dialogGeocoding || !hasDraftSelection || mergedDisabled || mergedReadonly}
          footer={
            clearable && (!isEmpty || hasDraftSelection) && popupProps?.footer === undefined
              ? ({ cancel, confirm }) => (
                  <MapDialogFooter
                    n={n}
                    clearText={t("common.clear")}
                    cancelText={popupProps?.cancelButtonText || t("dialog.cancelButtonText")}
                    confirmText={popupProps?.confirmButtonText || t("dialog.confirmButtonText")}
                    clearDisabled={dialogGeocoding || commitPending || mergedDisabled || mergedReadonly}
                    cancelLoading={Boolean(popupProps?.cancelButtonLoading || popupProps?.cancelButtonProps?.loading)}
                    cancelDisabled={Boolean(commitPending || popupProps?.cancelButtonDisabled || popupProps?.cancelButtonProps?.disabled)}
                    confirmLoading={commitPending || Boolean(popupProps?.confirmButtonProps?.loading)}
                    confirmDisabled={dialogGeocoding || !hasDraftSelection || mergedDisabled || mergedReadonly || Boolean(popupProps?.confirmButtonProps?.disabled)}
                    showCancel={popupProps?.cancelButton !== false}
                    showConfirm={popupProps?.confirmButton !== false}
                    cancelButtonProps={popupProps?.cancelButtonProps}
                    confirmButtonProps={popupProps?.confirmButtonProps}
                    onClear={handleDialogClear}
                    onCancel={cancel}
                    onConfirm={confirm}
                  />
                )
              : popupProps?.footer
          }
          beforeClose={({ action }) => (action === "confirm" ? handleConfirm() : true)}
          onOpenChange={setOpen}
          onCancel={() => setOpen(false)}
        >
          {dialogOpen ? (
            <MapGeocodingBusyContext.Provider value={setDialogGeocoding}>
              <MapView
                key={mapSessionKey}
                {...forwardedMapProps}
                center={forwardedMapProps.center ?? readCoordinates(defaultValue, alias)}
                defaultValue={sessionInitialDraft}
                style={mapStyle}
                onChange={(_scoped, full) => {
                  const nextDraft = full ? mergeDefinedFields(full) : {};
                  draftRef.current = nextDraft;
                  setHasDraftSelection(!isMapValueEmpty(nextDraft, latest.current.alias));
                }}
                onInit={(initial, completed) => {
                  const st = latest.current;
                  const draftCoords = readCoordinates(draftRef.current, st.alias);
                  const completedCoords = readCoordinates(completed, st.alias);
                  if (!draftCoords || !completedCoords || isSameCoordinate(draftCoords, completedCoords)) {
                    draftRef.current = mergeDefinedFields(draftRef.current, completed);
                  }
                  setHasDraftSelection(!isMapValueEmpty(draftRef.current, st.alias));
                  const curCoords = readCoordinates(st.currentValue, st.alias);
                  if (curCoords && completedCoords && isSameCoordinate(curCoords, completedCoords)) {
                    setResolvedDisplay(mergeDefinedFields(completed));
                  }
                  onInit?.(initial, completed);
                }}
                onStatusChange={onStatusChange}
                onSearch={onSearch}
                onLoadError={onLoadError}
                onClick={onClick}
                onMoveEnd={onMoveEnd}
                onZoomEnd={onZoomEnd}
                onTilesLoaded={onTilesLoaded}
                onLocate={onLocate}
                onLocateError={onLocateError}
                onFullscreenChange={onFullscreenChange}
              />
            </MapGeocodingBusyContext.Provider>
          ) : null}
        </Dialog>
      </FormFieldContext.Provider>
    </>
  );
});

export const MapSelect = withPropsDefaults<MapSelectProps, MapSelectInstance>(
  MapSelectControl,
  mapSelectProps,
);
export default MapSelect;
