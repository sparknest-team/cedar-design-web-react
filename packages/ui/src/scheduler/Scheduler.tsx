"use client";

import { useLayoutEffect } from "../_utils/use-layout-effect";
import { notifyService } from "../_utils/notify-service";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { cloneDeep, isEqual } from "lodash-es";
import { useResourceDirectory } from "./use-resource-directory";
import { useSchedulerHistory } from "./use-history";
import { useSchedulerKeyboard } from "./use-keyboard";
import { ResourceSelect } from "./ResourceSelect";
import { SchedulerEditor } from "./SchedulerEditor";
import { Select } from "../select";
import { Button } from "../button";
import { Empty } from "../empty";
import { Checkbox } from "../checkbox";
import { Alert } from "../alert";
import { Tag } from "../tag";
import { useI18n } from "../locale";
import { useConfig } from "../config-provider/context";
import { usePortalDirection } from "../config-provider/use-portal-direction";
import { AgendaView } from "./AgendaView";
import { MonthView } from "./MonthView";
import { TimeGrid } from "./TimeGrid";
import { TimelineView } from "./TimelineView";
import { schedulerMessages } from "./locale";
import { isValidSchedulerHiddenDays } from "./core/visible-days";
import {
  createSchedulerResourceRows, filterSchedulerEventsByResources, applySchedulerTransaction, diffSchedulerEvents, type SchedulerTransactionAction, moveSchedulerEvent, type SchedulerTransactionContext, getSchedulerDependencyIssues, getSchedulerCapacityIssues, getSchedulerAvailabilityIssues, duplicateSchedulerEvent, getSchedulerConflicts, SchedulerError, addSchedulerDays, cloneSchedulerEvent, getSchedulerRange, getSchedulerVisibleDays, navigateSchedulerDate,
  schedulerDate, schedulerDateKey, schedulerModes,  type SchedulerChange, type SchedulerChangeContext, type SchedulerResource, type SchedulerEvent,
} from "./core";

import { withPropsDefaults } from "../_utils/with-props-defaults";
import { schedulerProps, type SchedulerInstance } from "./props";
import type { SchedulerEventTemplate, SchedulerTemplateControls, SchedulerEditorRequest, SchedulerProps, SchedulerResourceErrorContext } from "./props";

const empty = [] as const;
function positive(value: number | undefined, fallback: number) {
  return value !== undefined && Number.isInteger(value) && value > 0 ? value : fallback;
}

const SchedulerControl = forwardRef<SchedulerInstance, SchedulerProps>(function SchedulerView({
  resourceDimensions = empty, resourceGroupDimensions = empty, resourceGroupBy, zoom, showDateHeader = true, defaultZoom = 1, onZoomChange, virtualListProps, showResourceLoad = false, expandedKeys, defaultExpandedKeys, onExpandedKeysChange, resourceDimension, defaultResourceDimension = "", onResourceDimensionChange,
  resourceFilters, defaultResourceFilters, onResourceFiltersChange, showSidebar = true,
  value, previewEvent, defaultValue = empty, resources: visibleResources = empty, requestResources, resolveResources, onResourceError, date, defaultDate, mode, defaultMode = "week", modes = schedulerModes,
  history = false, historyLimit = 20, selectable, selectedKeys: controlledKeys, defaultSelectedKeys = empty, onSelectedKeysChange, beforeTransaction, onTransaction, onTransactionError,
  allowOverlap = true, dependencies = empty, rulePolicy, workingHours, dateWorkingHours, disabledRanges, onRuleWarning,
  scale, defaultScale = "day", showAssignmentDetails, disabled, readOnly, editable = true, beforeChange, onChangeError, onChange, onValueChange, hiddenDays = empty, firstDayOfWeek = 1, monthEventLimit,
  showNowIndicator, initialScrollMinute, overlapEventLimit, eventLayout, resourceLabel,
  startHour = 8, endHour = 20, step = 30, slotDuration, snapDuration, defaultDuration, dragToCreate,
  onDateChange, onModeChange, onScaleChange, onRangeChange, onEventClick, onCellClick, onEditorRequest,
  renderEditor, renderToolbar, renderToolbarExtra, renderSidebar, renderSidebarExtra, renderResourceHeader, renderColumnBackground, renderEvent, renderEmpty, className,
  onClickCapture, onFocusCapture, onKeyDown, ...attributes
}, ref) {
  const { locale } = useI18n();
  const { dir: configuredDirection } = useConfig();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const explicitDirection = attributes.dir === "rtl" || attributes.dir === "ltr" ? attributes.dir : undefined;
  const inheritedDirection = usePortalDirection(anchor, explicitDirection);
  const forcedDirection = attributes.style?.direction;
  const direction = forcedDirection === "rtl" || forcedDirection === "ltr"
    ? forcedDirection : inheritedDirection === "rtl" ? "rtl" : "ltr";
  const baseMessages = schedulerMessages[locale.startsWith("zh") ? "zh-CN" : "en-US"];
  const messages = useMemo(() => resourceLabel ? { ...baseMessages, resources: resourceLabel } : baseMessages, [baseMessages, resourceLabel]);
  const [localDate, setLocalDate] = useState(() => schedulerDate(defaultDate ?? new Date()));
  const [localMode, setLocalMode] = useState(defaultMode);
  const [localZoom, setLocalZoom] = useState(defaultZoom);
  const requestedZoom = zoom ?? localZoom;
  const axisZoom = Number.isFinite(requestedZoom) ? Math.max(0.5, Math.min(4, requestedZoom)) : 1;
  function setZoom(value: number) {
    const next = Math.max(0.5, Math.min(4, value));
    if (zoom === undefined) setLocalZoom(next);
    onZoomChange?.(next);
  }
  const [localScale, setLocalScale] = useState(defaultScale);
  const [localEvents, setLocalEvents] = useState(() => defaultValue.map(cloneSchedulerEvent));
  const [editor, setEditor] = useState<SchedulerEditorRequest>();
  const activeEditor = useRef<SchedulerEditorRequest | undefined>(undefined);
  const keyboard = useSchedulerKeyboard(anchor, !!editor);
  const [original, setOriginal] = useState<SchedulerEvent>();
  const [error, setError] = useState<SchedulerError>();
  const parsed = +schedulerDate(date ?? localDate);
  const current = useMemo(() => Number.isFinite(parsed) ? new Date(parsed) : new Date(2000, 0, 1), [parsed]);
  const view = mode ?? localMode, unit = scale ?? localScale, events = value ?? localEvents;
  const [localFilters, setLocalFilters] = useState(() => structuredClone(defaultResourceFilters ?? {}));
  const filters = resourceFilters ?? localFilters;
  const [plainFilter, setPlainFilter] = useState<string[]>([]);
  const filterIds = useMemo(() => [...Object.values(filters).flat(), ...plainFilter], [filters, plainFilter]);
  const resourceErrorHandler = useRef({ anchor, onResourceError });
  useLayoutEffect(() => { resourceErrorHandler.current = { anchor, onResourceError }; }, [anchor, onResourceError]);
  const notifyResourceError = useCallback((error: unknown, context: SchedulerResourceErrorContext) => {
    const { anchor, onResourceError } = resourceErrorHandler.current;
    notifyService(anchor?.ownerDocument ?? globalThis.document, onResourceError, error, context);
  }, []);
  const resourceStore = useResourceDirectory(visibleResources, events, resolveResources, notifyResourceError, filterIds);
  const resources = resourceStore.directory;
  const remote = requestResources ? { request: requestResources, remember: resourceStore.remember, resolveSelected: resourceStore.resolveSelected, messages, onError: notifyResourceError } : undefined;
  const journal = useSchedulerHistory(events, history, historyLimit);
  const availability = useMemo(() => ({ workingHours, dateWorkingHours, disabledRanges }), [workingHours, dateWorkingHours, disabledRanges]);
  const ruleSnapshot = JSON.stringify([allowOverlap, dependencies, rulePolicy, availability]);
  const [warnings, setWarnings] = useState<SchedulerError[]>([]);
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const saving = useRef<object | null>(null);
  const mounted = useRef(false);
  const revision = useRef(0);
  const idSequence = useRef(0);
  const latest = useRef({ events, history, disabled, readOnly, resources, ruleSnapshot, onTransaction, onTransactionError, onRuleWarning, onChange, onChangeError, onValueChange });
  useLayoutEffect(() => {
    revision.current++;
    mounted.current = true;
    setPending(false);
    return () => {
      mounted.current = false;
      saving.current = null;
    };
  }, []);
  useLayoutEffect(() => {
    const previous = latest.current;
    if (previous.history !== history || previous.disabled !== disabled || previous.readOnly !== readOnly ||
      (previous.events !== events && (previous.events.length !== events.length || previous.events.some((item, i) => item !== events[i])))) {
      revision.current++;
    }
    latest.current = { events, history, disabled, readOnly, resources, ruleSnapshot, onTransaction, onTransactionError, onRuleWarning, onChange, onChangeError, onValueChange };
  });
  const [selecting, setSelecting] = useState(false);
  const [localKeys, setLocalKeys] = useState(() => [...defaultSelectedKeys]);
  const [batchResource, setBatchResource] = useState("");
  const selectionMode = !!selectable && selecting;
  const existingIds = useMemo(() => new Set(events.map(event => event.id)), [events]);
  const selectedKeys = [...new Set(controlledKeys ?? localKeys)].filter(id => existingIds.has(id));
  const selectedEvents = events.filter(event => selectedKeys.includes(event.id));
  function setSelected(next: string[]) {
    if (disabled || saving.current) return;
    if (controlledKeys === undefined) setLocalKeys([...next]);
    onSelectedKeysChange?.(next);
  }
  const rangeMode = view === "resource-timeline" && unit === "hour" ? "day" : view;
  const range = useMemo(() => getSchedulerRange(current, rangeMode, firstDayOfWeek), [current, rangeMode, firstDayOfWeek]);
  const lastRange = useRef("");
  useEffect(() => {
    const key = [+range.start, +range.end].join("/");
    if (key === lastRange.current) return;
    lastRange.current = key;
    onRangeChange?.({ start: new Date(range.start), end: new Date(range.end) });
  }, [range, onRangeChange]);
  const hidden = ["week", "month", "agenda"].includes(view) && isValidSchedulerHiddenDays(hiddenDays) ? hiddenDays : empty;
  const days = useMemo(() => getSchedulerVisibleDays(range, hidden), [range, hidden]);
  const format = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: "short", month: "short", day: "numeric" }), [locale]);
  const [query, setQuery] = useState("");
  const [localAxis, setLocalAxis] = useState(defaultResourceDimension);
  const axis = resourceDimension ?? localAxis;
  const crossGrouping = view === "resource-timeline" && resourceGroupDimensions.length >= 2
    && new Set(resourceGroupDimensions).size === resourceGroupDimensions.length
    && resourceGroupDimensions.every(id => id && resourceDimensions.some(dimension => dimension.id === id));
  const [localExpanded, setLocalExpanded] = useState(defaultExpandedKeys);
  const filteredResources = useMemo(() => visibleResources.filter(resource => {
    const ids = resourceDimensions.length ? filters[resource.dimensionId ?? ""] : plainFilter;
    return (crossGrouping || !axis || resource.dimensionId === axis) && (!ids?.length || ids.includes(resource.id));
  }), [visibleResources, resourceDimensions, filters, plainFilter, axis, crossGrouping]);
  const crossRows = useMemo(() => new Map((crossGrouping ? createSchedulerResourceRows(filteredResources, resourceGroupDimensions) : [])
    .map(row => [row.key, row])), [crossGrouping, filteredResources, resourceGroupDimensions]);
  const timelineResources = useMemo(() => crossGrouping ? [...crossRows.values()].map(row => ({
    ...row.resources[row.resources.length - 1], id: row.key, disabled: row.resources.some(item => item.disabled),
  })) : filteredResources, [crossRows, crossGrouping, filteredResources]);
  const filteredEvents = useMemo(() => filterSchedulerEventsByResources(events, resources, filters).filter(event =>
    event.title.toLocaleLowerCase().includes(query.toLocaleLowerCase()) &&
    (resourceDimensions.length > 0 || !plainFilter.length || event.resourceIds?.some(id => plainFilter.includes(id)))),
    [events, resources, filters, resourceDimensions, plainFilter, query]);
  const unscheduled = filteredEvents.filter(event => event.start == null && event.end == null);
  const columns = useMemo(() => view === "resource-day"
    ? filteredResources.map(resource => ({ key: resource.id, resource, date: range.start, label: resource.label }))
    : days.map(day => ({ key: schedulerDateKey(day), date: day, label: format.format(day) })), [view, filteredResources, days, range, format]);
  const first = Number.isInteger(startHour) && startHour >= 0 && startHour < 24 ? startHour : 8;
  const last = Number.isInteger(endHour) && endHour > first && endHour <= 24 ? endHour : 24;
  const interval = positive(step, 30) === step && 60 % step === 0 ? step : 30;
  const viewport = useRef<HTMLElement>(null);
  const scrolled = useRef(false);
  const timeMode = view === "day" || view === "week" || view === "resource-day";
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    const doc = viewport.current?.ownerDocument;
    if (!timeMode || !doc) return;
    if (!showNowIndicator) {
      setNow(new Date());
      return;
    }
    let timer: ReturnType<typeof setInterval> | undefined;
    let active = true;
    const sync = () => {
      if (!active) return;
      clearInterval(timer);
      setNow(new Date());
      if (!doc.hidden) timer = setInterval(() => {
        if (active && !doc.hidden) setNow(new Date());
      }, 30_000);
    };
    sync();
    doc.addEventListener("visibilitychange", sync);
    return () => {
      active = false;
      clearInterval(timer);
      doc.removeEventListener("visibilitychange", sync);
    };
  }, [timeMode, showNowIndicator]);
  const slotMinutes = Math.min(1440, positive(slotDuration, interval));
  useLayoutEffect(() => {
    if (scrolled.current || !timeMode || initialScrollMinute === undefined) return;
    const main = viewport.current;
    const body = main?.querySelector<HTMLElement>(".c-scheduler__time-body");
    const cell = body?.querySelector<HTMLElement>(".c-scheduler__time-cell");
    if (!main || !body || !cell) return;
    const height = cell.getBoundingClientRect().height || parseFloat(getComputedStyle(main).getPropertyValue("--c-scheduler-slot-height")) || 36;
    const minute = Math.max(first * 60, Math.min(initialScrollMinute, last * 60 - slotMinutes));
    const header = main.querySelector<HTMLElement>(".c-scheduler__time-header");
    main.scrollTop += body.getBoundingClientRect().top - main.getBoundingClientRect().top - (header?.offsetHeight ?? 0) + (minute - first * 60) / slotMinutes * height;
    scrolled.current = true;
  }, [timeMode, initialScrollMinute, first, last, slotMinutes, timelineResources.length]);
  const locked = disabled || readOnly || pending;
  function nextEventId() {
    let id: string;
    do {
      id = `scheduler-${Date.now()}-${++idSequence.current}`;
    } while (latest.current.events.some(event => event.id === id));
    return id;
  }
  function setDate(next: Date) {
    if (!mounted.current || disabled || !Number.isFinite(+next) || +next === +current) return;
    if (date === undefined) setLocalDate(new Date(next));
    onDateChange?.(new Date(next));
  }
  function create(at: Date, resourceId?: string, allDay = false, end?: Date, source: "cell" | "toolbar" | "drop" = "cell", template?: SchedulerEventTemplate) {
    const row = resourceId === undefined ? undefined : crossRows.get(resourceId);
    const resourceIds = row ? [...row.resourceIds] : resourceId ? [resourceId] : [...(template?.resourceIds ?? [])];
    if (locked || resources.some(item => resourceIds.includes(item.id) && item.disabled)) return;
    if (source === "cell") onCellClick?.({ date: new Date(at), resourceId: row ? undefined : resourceId, ...(row && { resourceIds: [...resourceIds] }) });
    const start = new Date(at);
    if (!template && !end && !allDay && !start.getHours() && !start.getMinutes() && !(view === "resource-timeline" && unit === "hour")) start.setHours(first);
    const finish = end ?? new Date(+start + (template?.duration ?? positive(defaultDuration, interval)) * 60000);
    if (!Number.isFinite(+finish)) return;
    openEditor({ action: "create", source, readonly: false, event: {
      id: nextEventId(), title: template?.title ?? "", allDay, resourceIds,
      ...(template && { description: template.description, color: template.color, accentColor: template.accentColor,
        backgroundColor: template.backgroundColor, backgroundPattern: template.backgroundPattern, metadata: template.metadata }),
      start: allDay ? schedulerDateKey(start) : start.toISOString(),
      end: allDay ? schedulerDateKey(addSchedulerDays(start, 1)) : finish.toISOString(),
    } });
  }
  const draggedTemplate = useRef<SchedulerEventTemplate | null>(null);
  function cancelTemplate() { draggedTemplate.current = null; }
  useLayoutEffect(() => cancelTemplate, [locked, editor, view, current, unit, axisZoom, direction, filters, crossRows, showSidebar]);
  const templateControls: SchedulerTemplateControls = {
    disabled: !!(locked || editor),
    cancelDrag: cancelTemplate,
    startDrag(template, event) {
      cancelTemplate();
      if (locked || editor || typeof template.title !== "string" ||
        (template.duration !== undefined && (!Number.isFinite(template.duration) || template.duration <= 0))) {
        event.preventDefault();
        return;
      }
      draggedTemplate.current = { ...template, resourceIds: template.resourceIds && [...template.resourceIds],
        metadata: template.metadata && { ...template.metadata } };
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = "copy";
        event.dataTransfer.setData("text/plain", template.title);
      }
    },
  };
  function select(event: SchedulerEvent) {
    if (disabled || saving.current) return;
    if (selectionMode) {
      setSelected(selectedKeys.includes(event.id) ? selectedKeys.filter(id => id !== event.id) : [...selectedKeys, event.id]);
      return;
    }
    onEventClick?.(cloneSchedulerEvent(event));
    openEditor({ action: "edit", source: "event", event: cloneSchedulerEvent(event), readonly: !!(readOnly || event.readonly) });
  }
  function openEditor(request: SchedulerEditorRequest) {
    if (!editable) {
      onEditorRequest?.(request);
      return;
    }
    setError(undefined);
    const source = request.action === "edit" ? events.find(item => item.id === request.event.id) : undefined;
    setOriginal(cloneDeep(source));
    activeEditor.current = request;
    setEditor(request);
  }
  function closeEditor() {
    if (!editor || activeEditor.current !== editor || saving.current) return;
    activeEditor.current = undefined;
    setError(undefined);
    setEditor(undefined);
  }
  function duplicateEvent(id: string) {
    if (!mounted.current || locked || saving.current) return false;
    const source = latest.current.events.find(event => event.id === id);
    if (!source || source.readonly) return false;
    try {
      const event = duplicateSchedulerEvent(source, nextEventId());
      openEditor({ action: "create", source: "duplicate", event, readonly: false });
      return true;
    } catch (cause) {
      setError(cause instanceof SchedulerError ? cause : new SchedulerError("rejected", String(cause)));
      return false;
    }
  }
  function commit(event: SchedulerEvent, remove = false) {
    if (!editor || activeEditor.current !== editor || editor.readonly) return;
    void transaction([{ type: remove ? "remove" : editor.action === "create" ? "create" : "update", event }], editor);
  }
  async function transaction(input: readonly SchedulerChange[], request?: SchedulerEditorRequest, action: SchedulerTransactionAction = "change", targetOrder?: readonly SchedulerEvent[]): Promise<boolean> {
    if (!mounted.current || disabled || readOnly || saving.current) return false;
    const owner = anchor?.ownerDocument ?? globalThis.document;
    const before = cloneDeep(latest.current.events);
    const changes = input.map(({ type, event }) => ({
      type, event: cloneDeep(cloneSchedulerEvent(event)), previous: before.find(item => item.id === event.id),
    }));
    for (const change of changes) {
      if (change.type !== "remove") change.event.title = change.event.title.trim() || messages.untitled;
    }
    const startRevision = revision.current;
    const blockedResource = (list: readonly SchedulerResource[]) => changes.some(({ type, event, previous }) => type !== "remove" && event.resourceIds?.some(id =>
      !previous?.resourceIds?.includes(id) && list.some(item => item.id === id && item.disabled)));
    const notices: SchedulerError[] = [];
    function check(code: "capacity" | "conflict" | "unavailable", issue: SchedulerError) {
      if (issue.issues?.some(item => item.code === "invalid-config")) throw issue;
      if (rulePolicy?.[code] === "allow") return;
      if (rulePolicy?.[code] === "warn") notices.push(issue);
      else throw issue;
    }
    const capacities = (list: readonly SchedulerResource[]) => JSON.stringify(changes.map(({ event }) => event.resourceIds?.map(id => list.find(item => item.id === id)?.capacity)));
    const capacitySnapshot = capacities(resources);
    let next = before.map(cloneSchedulerEvent);
    function context(): SchedulerTransactionContext {
      return cloneDeep({ action, previousValue: before.map(cloneSchedulerEvent), value: next.map(cloneSchedulerEvent),
        changes: changes.map(({ type, event, previous }): SchedulerChangeContext => ({ type, event: cloneSchedulerEvent(event),
          previous: previous && cloneSchedulerEvent(previous), value: next.map(cloneSchedulerEvent),
          conflicts: type === "remove" ? [] : getSchedulerConflicts(event, next) })) });
    }
    const ticket = {};
    saving.current = ticket;
    journal.discardProposal();
    setPending(true);
    setSaved(false);
    setWarnings([]);
    setError(undefined);
    try {
      if (request && original && (!changes[0].previous || !isEqual(cloneSchedulerEvent(original), cloneSchedulerEvent(changes[0].previous)))) throw new SchedulerError("stale", "The edited event changed");
      if (blockedResource(resources)) throw new SchedulerError("invalid-event", "The assigned resource is disabled");
      next = applySchedulerTransaction(before, changes);
      if (targetOrder) {
        const directory = new Map(next.map(event => [event.id, event]));
        next = targetOrder.map(event => directory.get(event.id)!);
      }
      if (getSchedulerDependencyIssues(next, dependencies).length) throw new SchedulerError("dependency", "Invalid dependency order");
      for (const { type, event } of changes) {
        if (type === "remove") continue;
        if (!allowOverlap && getSchedulerConflicts(event, next).length) check("conflict", new SchedulerError("conflict", "Resource already occupied"));
        const capacity = getSchedulerCapacityIssues(event, next, resources);
        if (capacity.length) check("capacity", new SchedulerError("capacity", "Resource capacity exceeded", undefined, capacity));
        const issues = getSchedulerAvailabilityIssues(event, availability);
        if (issues.length) check("unavailable", new SchedulerError("unavailable", "Outside resource availability", issues));
      }
      if (!beforeTransaction && beforeChange && changes.length !== 1) throw new SchedulerError("transaction-hook-required", "Batch persistence requires beforeTransaction");
      const transactionGuards = typeof beforeTransaction === "function" ? [beforeTransaction] : beforeTransaction;
      const changeGuards = typeof beforeChange === "function" ? [beforeChange] : beforeChange;
      const guards = transactionGuards?.map(guard => () => guard(context())) ?? changeGuards?.map(guard => () => guard(context().changes[0])) ?? [];
      for (const guard of guards) {
        if (await guard() === false || saving.current !== ticket) return false;
        if (revision.current !== startRevision || !isEqual(before, latest.current.events) ||
          ruleSnapshot !== latest.current.ruleSnapshot || capacitySnapshot !== capacities(latest.current.resources) || blockedResource(latest.current.resources)) {
          throw new SchedulerError("stale", "Data or permissions changed while saving");
        }
      }
    } catch (cause) {
      if (saving.current === ticket) {
        setError(cause instanceof SchedulerError ? cause : new SchedulerError("rejected", String(cause)));
        if (changes.length === 1 && latest.current.onChangeError) {
          notifyService(owner, latest.current.onChangeError, cause, context().changes[0]);
        }
        if (latest.current.onTransactionError) notifyService(owner, latest.current.onTransactionError, cause, context());
      }
      return false;
    } finally {
      if (saving.current === ticket) {
        saving.current = null;
        setPending(false);
      }
    }
    journal.record(before, next, action, value !== undefined);
    if (value === undefined) {
      latest.current.events = next;
      setLocalEvents(next);
    }
    if (request) {
      activeEditor.current = undefined;
      setEditor(undefined);
    }
    if (request || (changes.length === 1 && (changes[0].type === "move" || changes[0].type === "resize"))) setSaved(true);
    setWarnings(notices);
    if (notices.length) notifyService(owner, latest.current.onRuleWarning, [...notices]);
    if (latest.current.onValueChange) notifyService(owner, latest.current.onValueChange, cloneDeep(next));
    if (changes.length === 1 && latest.current.onChange) {
      notifyService(owner, latest.current.onChange, cloneDeep(next), context().changes[0]);
    }
    if (latest.current.onTransaction) notifyService(owner, latest.current.onTransaction, cloneDeep(next), context());
    return true;
  }
  function replay(action: "undo" | "redo") {
    const target = journal.target(action);
    if (!target || disabled || readOnly || saving.current) return Promise.resolve(false);
    return transaction(diffSchedulerEvents(latest.current.events, target), undefined, action, target);
  }
  function available(action: "undo" | "redo") {
    return mounted.current && !disabled && !readOnly && !saving.current && !!journal.target(action);
  }
  const handlers = useRef({ transaction, replay, available, setDate, duplicateEvent });
  useLayoutEffect(() => { handlers.current = { transaction, replay, available, setDate, duplicateEvent }; });
  useImperativeHandle(ref, () => ({
    change: change => handlers.current.transaction([change]),
    goToDate: next => handlers.current.setDate(next),
    duplicateEvent: id => handlers.current.duplicateEvent(id),
    transaction: changes => handlers.current.transaction(changes),
    undo: () => handlers.current.replay("undo"), redo: () => handlers.current.replay("redo"),
    get canUndo() { return handlers.current.available("undo"); },
    get canRedo() { return handlers.current.available("redo"); },
  }), []);
  const hasAvailability = workingHours !== undefined || !!dateWorkingHours?.length || !!disabledRanges?.length;
  function isUnavailable(start: Date, end: Date, resourceId?: string) {
    return getSchedulerAvailabilityIssues({ id: "cell", title: "", start, end, resourceIds: resourceId ? crossRows.get(resourceId)?.resourceIds ?? [resourceId] : [] }, availability).length > 0;
  }
  const common = { previewEvent: editor?.action === "create" ? editor.event : previewEvent, selectedKeys, selectionMode, locale, messages, disabled, events: filteredEvents, renderEvent, onSelect: select };
  const navigate = (direction: number) => setDate(navigateSchedulerDate(current, rangeMode, direction));
  const createFromToolbar = () => create(current, undefined, false, undefined, "toolbar");
  const toolbarContext = { date: new Date(current), mode: view };
  const rangeTitle = view === "month" ? current.toLocaleDateString(locale, { year: "numeric", month: "long" })
    : format.format(days[0] ?? range.start) + (days.length > 1 ? " – " + format.format(days[days.length - 1]) : "");
  return <section aria-busy={pending} aria-label={messages.title} tabIndex={-1} {...attributes} ref={setAnchor}
    onFocusCapture={event => { onFocusCapture?.(event); keyboard.remember(event.target); }}
    onClickCapture={event => { onClickCapture?.(event); if (!event.defaultPrevented) keyboard.remember(event.target); }}
    onKeyDown={event => { onKeyDown?.(event); keyboard.navigate(event); }}
    style={configuredDirection && attributes.dir == null ? { ...attributes.style, direction: forcedDirection ?? direction } : attributes.style}
    className={["c-scheduler", disabled && "c-scheduler--disabled", className].filter(Boolean).join(" ")}>
    <header className="c-scheduler__toolbar">{renderToolbar ? renderToolbar({ ...toolbarContext, navigate, create: createFromToolbar }) : <><div className="c-scheduler__navigation">
      <Button disabled={disabled} aria-label={messages.previous} onClick={() => navigate(-1)}><span dir="ltr" aria-hidden="true">{direction === "rtl" ? "›" : "‹"}</span></Button>
      <Button disabled={disabled} onClick={() => setDate(new Date())}>{messages.today}</Button>
      <Button disabled={disabled} aria-label={messages.next} onClick={() => navigate(1)}><span dir="ltr" aria-hidden="true">{direction === "rtl" ? "‹" : "›"}</span></Button>
      <strong className="c-scheduler__range-title">{rangeTitle}</strong></div>
      <div className="c-scheduler__navigation"><Select className="c-scheduler__mode-select" aria-label={messages.title} value={view} disabled={disabled}
        options={modes.map(value => ({value, label: messages.modes[value]}))}
        onValueChange={value => {
          const next = modes.find(item => item === value);
          if (!next || view === next) return;
          if (mode === undefined) setLocalMode(next);
          onModeChange?.(next);
        }} />
      {view === "resource-timeline" && <>
        <Select className="c-scheduler__mode-select" aria-label={messages.scale} value={unit} disabled={disabled}
          options={[{value: "hour", label: messages.hourScale}, {value: "day", label: messages.dayScale}]}
          onValueChange={next => {
            if (next !== "hour" && next !== "day") return;
            if (scale === undefined) setLocalScale(next);
            onScaleChange?.(next);
          }} />
        <Button variant="text" aria-label={messages.zoomOut} disabled={disabled || axisZoom <= 0.5} onClick={() => setZoom(axisZoom / 2)}>−</Button>
        <span>{Math.round(axisZoom * 100)}%</span>
        <Button variant="text" aria-label={messages.zoomIn} disabled={disabled || axisZoom >= 4} onClick={() => setZoom(axisZoom * 2)}>+</Button>
      </>}
      {!!resourceDimensions.length && !crossGrouping && view.startsWith("resource-") &&
        <Select className="c-scheduler__mode-select" aria-label={messages.resourceDimension} value={axis} disabled={disabled}
          options={[{value: "", label: messages.allResources}, ...resourceDimensions.map(({id, label}) => ({value: id, label}))]}
          onValueChange={next => {
            if (typeof next !== "string") return;
            if (resourceDimension === undefined) setLocalAxis(next);
            onResourceDimensionChange?.(next);
          }} />}
      {renderToolbarExtra?.(toolbarContext)}
      {!readOnly && <Button status="primary" disabled={locked} onClick={createFromToolbar}>{messages.create}</Button>}</div></>}
    </header>
    {(selectable || history) && <div className="c-scheduler__batch-toolbar">
      {selectable && <Checkbox checked={selecting} disabled={disabled || pending} onValueChange={value => setSelecting(value === true)}>{messages.selectMode}</Checkbox>}
      {selectionMode && <>
        <span>{messages.selected} {selectedEvents.length}</span>
        <Button disabled={disabled || pending || !selectedEvents.length} onClick={() => setSelected([])}>{messages.clearSelection}</Button>
        <Button disabled={locked || !selectedEvents.length} onClick={() => {
          if (selectedEvents.some(event => event.start == null)) { setError(new SchedulerError("invalid-event", messages.errors["invalid-event"])); return; }
          void transaction(selectedEvents.map(event => ({ type: "move", event: moveSchedulerEvent(event, addSchedulerDays(event.start!, 1)) })));
        }}>{messages.moveDay}</Button>
        {!!resources.length && <>
          <Select aria-label={messages.resources} className="c-scheduler__mode-select" disabled={locked} value={batchResource || undefined}
            options={resources.map(item => ({ value: item.id, label: item.label, disabled: item.disabled }))}
            onValueChange={value => setBatchResource(typeof value === "string" ? value : "")} />
          <Button disabled={locked || !selectedEvents.length || !resources.some(item => item.id === batchResource && !item.disabled)}
            onClick={() => void transaction(selectedEvents.map(event => ({ type: "update", event: { ...event, resourceIds: [...new Set([...(event.resourceIds ?? []), batchResource])] } })))}>
            {messages.addResource}</Button>
        </>}
        <Button status="danger" disabled={locked || !selectedEvents.length} onClick={() => void transaction(selectedEvents.map(event => ({ type: "remove", event })))}>{messages.removeSelected}</Button>
      </>}
      {history && <>
        <Button disabled={locked || !journal.buttons.undo} onClick={() => void replay("undo")}>{messages.undo}</Button>
        <Button disabled={locked || !journal.buttons.redo} onClick={() => void replay("redo")}>{messages.redo}</Button>
      </>}
    </div>}
    {error && <Alert status="danger" role="alert">{messages.errors[error.code]}</Alert>}
    {warnings.map((warning, index) => <Alert status="warning" role="status" key={warning.code + index}>{messages.errors[warning.code]}</Alert>)}
    {resourceStore.failed && <Alert status="warning" role="alert">{messages.resolveError} <Button variant="text" onClick={() => void resourceStore.retry()}>{messages.retryResources}</Button></Alert>}
    <div className="c-scheduler__workspace">
      {showSidebar && <aside className="c-scheduler__sidebar" onDragEnd={cancelTemplate}>
        {renderSidebar ? renderSidebar({ ...templateControls, unscheduled }) : <>
        {renderSidebarExtra?.(templateControls)}
        <input type="search" aria-label={messages.search} placeholder={messages.search} value={query} disabled={disabled} onChange={e => setQuery(e.target.value)} />
        {resourceDimensions.map(dimension => <ResourceSelect remote={remote} dimensionId={dimension.id} key={dimension.id} label={dimension.label} disabled={disabled}
          resources={resources.filter(resource => resource.dimensionId === dimension.id)} value={filters[dimension.id] ?? empty}
          onChange={ids => {
            const next = { ...structuredClone(filters), [dimension.id]: ids };
            if (resourceFilters === undefined) setLocalFilters(structuredClone(next));
            onResourceFiltersChange?.(next);
          }} />)}
        {!resourceDimensions.length && (!!resources.length || !!remote || !!resolveResources) && <ResourceSelect remote={remote} label={messages.resources} resources={resources}
          value={plainFilter} disabled={disabled} onChange={setPlainFilter} />}
        <div className="c-scheduler__sidebar-title">{messages.unscheduled} <Tag size="sm">{unscheduled.length}</Tag></div>
        {unscheduled.map(event => <button type="button" key={event.id}
          className={selectionMode && selectedKeys.includes(event.id) ? "c-scheduler__event c-scheduler__event--selected" : "c-scheduler__event"}
          disabled={disabled} aria-pressed={selectionMode ? selectedKeys.includes(event.id) : undefined} onClick={() => select(event)}>
          {renderEvent ? renderEvent(event) : event.title}</button>)}
        {!unscheduled.length && <Empty description={messages.empty} />}</>}
      </aside>}
      <main ref={viewport} className="c-scheduler__main"
        onDragOverCapture={event => { if (draggedTemplate.current && !locked && !editor) event.preventDefault(); }}
        onDropCapture={event => {
          const template = draggedTemplate.current;
          if (!template) return;
          cancelTemplate();
          event.preventDefault();
          event.stopPropagation();
          const cell = (event.target as Element).closest<HTMLElement>("[data-scheduler-date]");
          if (locked || editor || !cell || !event.currentTarget.contains(cell) || cell.matches(":disabled,[aria-disabled=true]")) return;
          const at = new Date(cell.dataset.schedulerDate!);
          const allDay = view === "month" || cell.dataset.schedulerAllDay === "true";
          if (view === "resource-timeline" && unit === "day") at.setHours(first, 0, 0, 0);
          create(at, cell.dataset.schedulerResource, allDay, undefined, "drop", template);
        }}>
      {view === "month" ? <MonthView {...common} dir={direction} onMove={event => { void transaction([{ type: "move", event }]); }} days={days} date={current} locked={locked} weekdayCount={7 - new Set(hidden).size}
        monthLimit={positive(monthEventLimit, 3)} onCreate={day => create(day, undefined, true)} />
      : view === "agenda" ? <AgendaView {...common} days={days} resources={resources} renderEmpty={renderEmpty} />
      : view.startsWith("resource-") && !timelineResources.length ? (renderEmpty ? renderEmpty() : <Empty description={messages.noResources} />)
      : view === "resource-timeline" ? <TimelineView {...common} dir={direction} dependencies={dependencies} zoom={axisZoom} showDateHeader={showDateHeader} virtualListProps={virtualListProps} startHour={first} snapDuration={Math.min(1440, positive(snapDuration, interval))}
        onModify={(type, event) => { void transaction([{ type, event }]); }} loadEvents={showResourceLoad ? events : undefined} date={current} renderResourceHeader={renderResourceHeader} isUnavailable={hasAvailability ? isUnavailable : undefined} resources={timelineResources} crossRows={crossRows} resourceGroupBy={resourceGroupBy} expandedKeys={expandedKeys ?? localExpanded} onExpandedKeysChange={keys => {
        if (expandedKeys === undefined) setLocalExpanded(keys);
        onExpandedKeysChange?.(keys);
      }} range={range} scale={unit} locked={locked} onCreate={create} />
      : <TimeGrid {...common} onModify={(type,event)=>{void transaction([{type,event}]);}} renderResourceHeader={renderResourceHeader} renderColumnBackground={renderColumnBackground} isUnavailable={hasAvailability ? isUnavailable : undefined} columns={columns} startHour={first} endHour={last} step={slotMinutes}
        snapDuration={Math.min(1440, positive(snapDuration, interval))} dragToCreate={dragToCreate} eventLayout={eventLayout ?? (view === "week" ? "stack" : "columns")}
        today={now} now={showNowIndicator ? now : undefined} overlapEventLimit={positive(overlapEventLimit, 0)}
        locked={locked} dir={direction} onCreate={create} onCreateRange={(start, end, resourceId) => create(start, resourceId, false, end)} />}
    </main></div>
    <div className="c-scheduler__live" role="status" aria-live="polite">
      {pending ? messages.pending : saved ? messages.saved : ""}
    </div>
    {editor && <SchedulerEditor key={editor.event.id} renderEditor={renderEditor} request={editor} remote={remote} resources={resources} resourceDimensions={resourceDimensions} pending={pending} locked={disabled || readOnly}
      showAssignmentDetails={showAssignmentDetails} messages={messages} error={error} onClose={closeEditor}
      onCommit={commit} onDuplicate={() => { if (activeEditor.current === editor) duplicateEvent(editor.event.id); }} />}
  </section>;
});

export const Scheduler = withPropsDefaults<SchedulerProps, SchedulerInstance>(SchedulerControl, schedulerProps);
