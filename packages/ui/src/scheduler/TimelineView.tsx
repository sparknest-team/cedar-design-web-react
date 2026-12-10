"use client";
import { inertAttribute } from "../_utils/inert";
import { EventCard } from "./EventCard";
import { PreviewContent } from "./PreviewContent";

import { useLayoutEffect } from "../_utils/use-layout-effect";
import { Fragment, useMemo, useRef, useState, type PointerEvent, type DragEvent, type CSSProperties, type ReactNode } from "react";
import { createSchedulerTimeAxis, getSchedulerCellDate, moveSchedulerResourceRow, groupSchedulerResources, getSchedulerResourceSummary, type SchedulerResourceSummary, layoutSchedulerTimeline, type SchedulerEvent, type SchedulerRange, type SchedulerResourceRow, type SchedulerResource, type SchedulerScale } from "./core";
import { trackTimelinePointer } from "./timeline-pointer";
import { projectSchedulerDrag, type SchedulerResize } from "./drag";
import { TimelineDependencies } from "./TimelineDependencies";
import { useTimelineViewport } from "./use-timeline-viewport";
import { VirtualList } from "../list/VirtualList";
import { Tag } from "../tag";
import { Progress } from "../progress";
import type { SchedulerProps } from "./props";
import type { SchedulerMessages } from "./locale";

interface TimelineViewProps {
  dir?: "ltr" | "rtl";
  dependencies: NonNullable<SchedulerProps["dependencies"]>;
  zoom: number;
  showDateHeader: boolean;
  virtualListProps?: SchedulerProps["virtualListProps"];
  date: Date;
  renderResourceHeader?: SchedulerProps["renderResourceHeader"];
  range: SchedulerRange;
  scale: SchedulerScale;
  snapDuration: number;
  startHour: number;
  onModify: (type: "move" | "resize", event: SchedulerEvent) => void;
  loadEvents?: readonly SchedulerEvent[];
  events: readonly SchedulerEvent[];
  previewEvent?: SchedulerEvent;
  resources: readonly SchedulerResource[];
  crossRows: ReadonlyMap<string, SchedulerResourceRow>;
  resourceGroupBy?: (resource: SchedulerResource) => string;
  expandedKeys?: readonly string[];
  onExpandedKeysChange: (keys: string[]) => void;
  locale: string;
  messages: SchedulerMessages;
  disabled?: boolean;
  locked?: boolean;
  selectionMode?: boolean;
  selectedKeys?: readonly string[];
  isUnavailable?: (start: Date, end: Date, resourceId: string) => boolean;
  onCreate: (date: Date, resourceId: string, allDay: boolean) => void;
  onSelect: (event: SchedulerEvent) => void;
  renderEvent?: (event: SchedulerEvent) => ReactNode;
}

export function TimelineView({ dir, previewEvent, dependencies, showDateHeader, zoom, virtualListProps, date, renderResourceHeader, range, scale, snapDuration, startHour, onModify, events, loadEvents, resources, crossRows, resourceGroupBy, expandedKeys, onExpandedKeysChange, locale, messages, disabled, locked, selectionMode, selectedKeys = [], isUnavailable, onCreate, onSelect, renderEvent }: TimelineViewProps) {
  const [initialZoom] = useState(zoom);
  const axis = useMemo(() => createSchedulerTimeAxis(range, scale), [range, scale]);
  const grouped = crossRows.size > 0 || !!resourceGroupBy;
  const groups = useMemo(() => groupSchedulerResources(resources,
    crossRows.size ? resource => crossRows.get(resource.id)!.groupKey : resourceGroupBy),
    [resources, crossRows, resourceGroupBy]);
  const drag = useRef<{ eventId: string; snapshot: string; source: SchedulerResource; resize: SchedulerResize } | null>(null);
  const timeline = useRef<HTMLDivElement>(null);
  const pointer = useRef<ReturnType<typeof trackTimelinePointer> | null>(null);
  useLayoutEffect(() => {
    const element = timeline.current!;
    // Install before touchstart so the browser permits canceling a held gesture.
    const touchMove = (event: TouchEvent) => pointer.current?.onTouchMove(event);
    element.addEventListener("touchmove", touchMove, { passive: false });
    return () => element.removeEventListener("touchmove", touchMove);
  }, []);
  const suppressClick = useRef(false);
  const [dragPreview, setPreview] = useState<SchedulerEvent>();
  const preview = dragPreview ?? previewEvent;
  function clearDrag() {
    drag.current = null;
    const stop = pointer.current;
    pointer.current = null;
    stop?.();
    setPreview(undefined);
  }
  useLayoutEffect(() => clearDrag, [range, scale, crossRows, resources, expandedKeys, resourceGroupBy, selectionMode, locked, snapDuration, zoom, dir]);

  function beginDrag(native: DragEvent, event: SchedulerEvent, source: SchedulerResource, resize: SchedulerResize) {
    if (pointer.current || locked || selectionMode || event.readonly) {
      native.preventDefault();
      return;
    }
    drag.current = { eventId: event.id, snapshot: JSON.stringify(event), source, resize };
    if (native.dataTransfer) {
      native.dataTransfer.effectAllowed = "move";
      native.dataTransfer.setData("text/plain", event.title);
    }
  }

  function project(at: Date, target: SchedulerResource) {
    const operation = drag.current;
    if (!operation || locked || selectionMode || target.disabled) return;
    const event = events.find(item => item.id === operation.eventId);
    if (!event || event.readonly || JSON.stringify(event) !== operation.snapshot) return;
    const from = crossRows.get(operation.source.id), to = crossRows.get(target.id);
    if (!from && operation.source.dimensionId !== target.dimensionId) return;
    const next = projectSchedulerDrag(event, at, operation.resize, snapDuration, startHour,
      from ? undefined : operation.source.id, to ? undefined : target.id, scale === "hour" ? false : undefined);
    if (!next) return;
    if (from && to && !operation.resize) {
      for (const [index, id] of from.resourceIds.entries()) {
        const targetId = to.resourceIds[index];
        if (id === targetId || !next.resourceDetails?.[id]) continue;
        if (!event.resourceIds?.includes(targetId)) next.resourceDetails[targetId] = { ...next.resourceDetails[id] };
        delete next.resourceDetails[id];
      }
      next.resourceIds = moveSchedulerResourceRow(event.resourceIds ?? [], from, to);
    }
    return next;
  }

  function finish(at: Date, target: SchedulerResource) {
    const operation = drag.current;
    const next = project(at, target);
    clearDrag();
    if (next && operation) onModify(operation.resize ? "resize" : "move", next);
  }

  function beginPointer(native: PointerEvent<HTMLElement>, event: SchedulerEvent, source: SchedulerResource, resize: SchedulerResize) {
    if (native.button !== 0 || native.isPrimary === false || locked || selectionMode || event.readonly) return;
    clearDrag();
    const origin = native.currentTarget;
    const root = origin.closest<HTMLElement>(".c-scheduler__timeline")!;
    drag.current = { eventId: event.id, snapshot: JSON.stringify(event), source, resize };
    pointer.current = trackTimelinePointer(origin, native.nativeEvent,
      (x, y) => {
        suppressClick.current = true;
        latestPoint.current(root, x, y, false);
      },
      (x, y) => latestPoint.current(root, x, y, true),
      () => { pointer.current = null; drag.current = null; setPreview(undefined); });
  }

  function point(root: HTMLElement, x: number, y: number, release: boolean) {
    const cell = root.ownerDocument.elementsFromPoint(x, y)
      .map(el => el.closest<HTMLButtonElement>("button[data-scheduler-date]")).find(el => el && root.contains(el));
    const target = cell && resources.find(resource => resource.id === cell.dataset.schedulerResource);
    if (!cell || !target || cell.disabled) {
      if (release) clearDrag();
      else setPreview(undefined);
      return;
    }
    const rect = cell.getBoundingClientRect();
    const rtl = getComputedStyle(cell).direction === "rtl";
    const fraction = rect.width ? (rtl ? rect.right - x : x - rect.left) / rect.width : 0;
    const date = scale === "hour" ? getSchedulerCellDate(cell.dataset.schedulerDate!, 60, fraction, snapDuration) : new Date(cell.dataset.schedulerDate!);
    if (release) finish(date, target);
    else setPreview(project(date, target));

  }

  const latestPoint = useRef(point);
  useLayoutEffect(() => { latestPoint.current = point; });

  const summaries = useMemo(() => {
    if (!loadEvents) return undefined;
    const directory = new Map<string, SchedulerResource>();
    for (const row of resources) {
      for (const member of crossRows.get(row.id)?.resources ?? [row]) directory.set(member.id, member);
    }
    const values = new Map<string, SchedulerResourceSummary>();
    for (const member of directory.values()) {
      try {
        values.set(member.id, getSchedulerResourceSummary(loadEvents, member, range));
      } catch {
        // Invalid assignments or capacity leave only this resource without a summary.
      }
    }
    return values;
  }, [loadEvents, resources, crossRows, range]);
  const expanded = expandedKeys ?? groups.map(group => group.key);
  const format = useMemo(() => new Intl.DateTimeFormat(locale, scale === "hour"
    ? { hour: "2-digit", minute: "2-digit", timeZoneName: "short", hour12: false }
    : { weekday: "short", month: "short", day: "numeric" }), [locale, scale]);
  useTimelineViewport(timeline, zoom, !!virtualListProps, scale, +range.start, +range.end, startHour);
  const entries = useMemo(() => {
    const result: { key: string; label: string; group: typeof groups[number]; resource?: SchedulerResource }[] = [];
    for (const group of groups) {
      const label = crossRows.get(group.resources[0].id)?.groupLabel ?? (group.key || messages.unassigned);
      if (grouped) result.push({ key: "group:" + group.key, group, label });
      if (!grouped || !expandedKeys || expandedKeys.includes(group.key)) {
        for (const resource of group.resources) result.push({ key: "resource:" + resource.id, label, group, resource });
      }
    }
    return result;
  }, [groups, grouped, expandedKeys, crossRows, messages.unassigned]);
  const periods = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", ...(scale === "hour" && { day: "numeric" }) });
    const spans: { label: string; count: number }[] = [];
    for (const cell of axis.cells) {
      const label = formatter.format(cell.start);
      const last = spans.at(-1);
      if (last?.label === label) last.count++;
      else spans.push({ label, count: 1 });
    }
    return spans;
  }, [axis, locale, scale]);
  const headingContent = <>{showDateHeader && <div className="c-scheduler__timeline-heading"><span />
    {periods.map(period => <span key={period.label} style={{ gridColumn: "span " + period.count }}>{period.label}</span>)}
  </div>}<div className="c-scheduler__timeline-heading"><span>{messages.resources}</span>
      {axis.cells.map(cell => <span key={+cell.start}>{format.format(cell.start)}</span>)}
    </div></>;
  function renderEntry({ group, label, resource }: typeof entries[number]) {
    if (!resource) {
      const open = expanded.includes(group.key);
      return <button type="button" className="c-scheduler__resource-group" disabled={disabled}
        aria-expanded={open} onClick={() => onExpandedKeysChange(open
          ? expanded.filter(key => key !== group.key) : [...expanded, group.key])}>
        <span aria-hidden="true">{open ? "▾" : "▸"}</span> {label} ({group.resources.length})
      </button>;
    }
    const crossRow = crossRows.get(resource.id);
    const members = crossRow?.resources ?? [resource];
    const leaf = members[members.length - 1];
    const ids = crossRow?.resourceIds ?? [resource.id];
    const items = layoutSchedulerTimeline(events.filter(event => ids.every(id => event.resourceIds?.includes(id))),
      range, scale === "hour" ? "time" : "day");
    const ghost = preview && ids.every(id => preview.resourceIds?.includes(id)) ? layoutSchedulerTimeline(
      [...items.map(item => item.event).filter(event => event.id !== preview.id), preview], range, scale === "hour" ? "time" : "day",
    ).find(item => item.event.id === preview.id) : undefined;
    return <div key={resource.id} className="c-scheduler__timeline-row">
      <div className="c-scheduler__resource-label" style={{ color: leaf.color }}>
        {renderResourceHeader ? renderResourceHeader({ date: new Date(date), resource: leaf, resources: members }) : virtualListProps && crossRow ? members.map(member => member.label).join(" / ") : leaf.label}
        {summaries && members.map(member => {
          const summary = summaries.get(member.id);
          const peak = summary?.peakLoad ?? 0;
          const status = peak > (member.capacity ?? Infinity) ? "danger" : "default";
          return <div key={member.id}>
            <Tag size="sm" status={status}>{member.label}: {peak} / {member.capacity ?? "∞"}</Tag>
            {member.capacity != null && <Progress percent={member.capacity > 0 ? Math.min(100, peak / member.capacity * 100) : peak > 0 ? 100 : 0}
              status={status} showText={false} aria-label={messages.peakLoad} />}
            {summary?.utilization != null && <span>{messages.utilization} {summary.utilization.toFixed(1)}%</span>}
          </div>;
        })}
      </div>
      <div className="c-scheduler__timeline-track" style={{ "--c-scheduler-lanes": items[0]?.columns ?? 1 } as CSSProperties}>
        <div className="c-scheduler__timeline-cells">{axis.cells.map(cell => {
          const unavailable = scale === "hour" && isUnavailable?.(cell.start, cell.end, resource.id);
          return <button key={+cell.start} type="button" disabled={locked || disabled || resource.disabled}
            className={unavailable ? "c-scheduler__cell--unavailable" : undefined} title={unavailable ? messages.unavailable : undefined}
            data-scheduler-date={cell.start.toISOString()} data-scheduler-resource={resource.id}
            aria-label={messages.add + ": " + (grouped ? label + " / " : "") + resource.label + " " + format.format(cell.start)}
            onDragOver={native => { if (drag.current && !locked && !resource.disabled) native.preventDefault(); }}
            onDrop={native => { native.preventDefault(); finish(cell.start, resource); }}
            onClick={() => onCreate(new Date(cell.start), resource.id, false)} />;
        })}</div>
        {items.map(item => <div key={item.event.id} className="c-scheduler__timeline-event" data-scheduler-event-id={item.event.id}
          style={{ insetInlineStart: item.start * 100 + "%", width: (item.end - item.start) * 100 + "%", "--c-scheduler-lane": item.column } as CSSProperties}>
          <EventCard event={item.event} compact label={item.event.title} locked={locked || disabled || selectionMode} disabled={disabled}
            selected={selectionMode ? selectedKeys.includes(item.event.id) : undefined} onSelect={onSelect}
            onPointerDown={native => beginPointer(native, item.event, resource, false)}
            onDragStart={native => beginDrag(native, item.event, resource, false)} onDragEnd={() => { drag.current = null; }}
            handles={scale === "hour" && !locked && !selectionMode && !item.event.readonly && !item.event.allDay && !item.event.milestone && item.event.resizable !== false &&
              (["start", "end"] as const).map(edge => <span key={edge} draggable={false} aria-hidden="true" style={{ touchAction: "auto" }}
                onPointerDown={native => {native.stopPropagation();beginPointer(native, item.event, resource, edge === "start" ? "start" : true);}}
                className={"c-scheduler__resize" + (edge === "start" ? " c-scheduler__resize--start" : "")}
                title={edge === "start" ? messages.resizeStart : messages.resize}
                onDragStart={native => {native.stopPropagation();beginDrag(native, item.event, resource, edge === "start" ? "start" : true);}}
                onDragEnd={() => { drag.current = null; }} />)}>
            {renderEvent ? renderEvent(item.event) : item.event.title}
          </EventCard>
        </div>)}
        {ghost && <div aria-hidden="true" {...inertAttribute} className="c-scheduler__timeline-event c-scheduler__drag-preview c-scheduler__event"
          style={{ insetInlineStart: ghost.start * 100 + "%", width: (ghost.end - ghost.start) * 100 + "%", "--c-scheduler-lane": ghost.column } as CSSProperties}>
          <PreviewContent event={ghost.event} locale={locale} messages={messages} renderEvent={renderEvent} />
        </div>}
      </div>
    </div>;
  }
  return <div ref={timeline} className={"c-scheduler__timeline" + (virtualListProps ? " c-scheduler__timeline--virtual" : "")}
    onPointerDownCapture={() => { suppressClick.current = false; }}
    onClickCapture={e => { if (suppressClick.current && e.detail !== 0) { e.stopPropagation(); e.preventDefault(); suppressClick.current = false; } }}
    style={{ position: "relative", "--c-scheduler-axis-count": axis.cells.length, "--c-scheduler-axis-zoom": initialZoom } as CSSProperties}>
    {virtualListProps ? <>
      <div className="c-scheduler__virtual-heading">{headingContent}</div>
      <VirtualList preserveScrollAnchor data={entries} className="c-scheduler__virtual-rows" contentClassName="c-scheduler__virtual-content"
        contentRole="presentation" options={{ height: virtualListProps.height ?? "var(--c-scheduler-virtual-height)",
          estimatedSize: Number.isFinite(virtualListProps.estimatedSize) && virtualListProps.estimatedSize! > 0 ? virtualListProps.estimatedSize : 80,
          buffer: Number.isInteger(virtualListProps.buffer) && virtualListProps.buffer! > 0 ? virtualListProps.buffer : 10 }}
        renderItem={({ item }) => <div data-scheduler-entry={item.key}>{renderEntry(item)}</div>} />
    </> : <>{headingContent}{entries.map(item => <Fragment key={item.key}>{renderEntry(item)}</Fragment>)}</>}
    {!!dependencies.length && <TimelineDependencies key={virtualListProps ? "virtual" : "full"} timeline={timeline} events={events} dependencies={dependencies} />}
  </div>;
}
