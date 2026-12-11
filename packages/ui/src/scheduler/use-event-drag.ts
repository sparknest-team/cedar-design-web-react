"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState, type DragEvent, type PointerEvent, type MouseEvent, type RefObject } from "react";
import { projectSchedulerDrag, type SchedulerResize } from "./drag";
import { getSchedulerCellDate, type SchedulerEvent, type SchedulerResource } from "./core";
import { trackTimelinePointer } from "./timeline-pointer";

interface DropTarget { date: Date; resource?: SchedulerResource; allDay?: boolean }
interface DragOptions {
  snap?: number;
  startHour?: number;
  resources?: ReadonlyMap<string, SchedulerResource>;
  host?: RefObject<HTMLDivElement | null>;
  dir?: "ltr" | "rtl";
}
export function useEventDrag(layout: readonly unknown[], events: readonly SchedulerEvent[], locked: boolean,
  onModify?: (type: "move" | "resize", event: SchedulerEvent) => void,
  { snap = 1, startHour = 0, resources, host, dir }: DragOptions = {}) {
  const ownRoot = useRef<HTMLDivElement>(null);
  const root = host ?? ownRoot;
  const source = useRef<{id: string; snapshot: string; resource?: SchedulerResource; resize: SchedulerResize} | null>(null);
  const pointer = useRef<ReturnType<typeof trackTimelinePointer> | null>(null);
  const suppressClick = useRef(false);
  const [preview, setPreview] = useState<SchedulerEvent>();
  function stop() {
    pointer.current?.();
    pointer.current = null;
    source.current = null;
    setPreview(undefined);
  }
  useLayoutEffect(() => stop, [layout, locked, snap, startHour, resources, dir]);
  useLayoutEffect(() => {
    const el = root.current!;
    const touchMove = (event: TouchEvent) => pointer.current?.onTouchMove(event);
    el.addEventListener("touchmove", touchMove, { passive: false });
    return () => el.removeEventListener("touchmove", touchMove);
  }, [root]);

  function project(target: DropTarget | undefined) {
    const original = source.current;
    if (!target || !original || locked || target.resource?.disabled) return;
    if (original.resource && target.resource && original.resource.dimensionId !== target.resource.dimensionId) return;
    const event = events.find(item => item.id === original.id);
    if (!event || event.readonly || JSON.stringify(event) !== original.snapshot) return;
    return projectSchedulerDrag(event, target.date, original.resize, snap, startHour, original.resource?.id, target.resource?.id, target.allDay);
  }
  function finish(target?: DropTarget) {
    const type = source.current?.resize ? "resize" : "move";
    const next = project(target);
    stop();
    if (next) onModify?.(type, next);
  }
  const latest = useRef({ project, finish });
  useLayoutEffect(() => { latest.current = { project, finish }; });

  function targetAt(x: number, y: number) {
    const host = root.current;
    const cell = host?.ownerDocument.elementsFromPoint(x, y).map(el => el.closest<HTMLElement>("[data-scheduler-date]"))
      .find(el => el && host.contains(el));
    if (!cell || cell.matches(":disabled,[aria-disabled=true]")) return;
    const {schedulerDate, schedulerDuration, schedulerAllDay, schedulerResource} = cell.dataset;
    let date = new Date(schedulerDate!);
    if (schedulerDuration) {
      const rect = cell.getBoundingClientRect();
      date = getSchedulerCellDate(date, Number(schedulerDuration), rect.height ? (y - rect.top) / rect.height : 0, snap);
    }
    return { date, resource: resources?.get(schedulerResource ?? ""), allDay: schedulerAllDay === undefined ? undefined : schedulerAllDay === "true" };
  }
  function beginPointer(native: PointerEvent<HTMLElement>, event: SchedulerEvent, resource?: SchedulerResource, resize: SchedulerResize = false) {
    if (native.button !== 0 || native.isPrimary === false || locked || event.readonly) return;
    stop();
    source.current = { id: event.id, snapshot: JSON.stringify(event), resource, resize };
    pointer.current = trackTimelinePointer(native.currentTarget, native.nativeEvent,
      (x, y) => {
        suppressClick.current = true;
        setPreview(latest.current.project(targetAt(x, y)));
      },
      (x, y) => latest.current.finish(targetAt(x, y)),
      () => { pointer.current = null; source.current = null; setPreview(undefined); });
  }
  function beginDrag(native: DragEvent, event: SchedulerEvent, resource?: SchedulerResource, resize: SchedulerResize = false) {
    if (pointer.current || locked || event.readonly) { native.preventDefault(); return; }
    source.current = { id: event.id, snapshot: JSON.stringify(event), resource, resize };
    if (native.dataTransfer) {
      native.dataTransfer.effectAllowed = "move";
      native.dataTransfer.setData("text/plain", event.title);
    }
  }
  function resetClick() { suppressClick.current = false; }
  function captureClick(event: MouseEvent) {
    if (!suppressClick.current || event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
    resetClick();
  }
  return { root, preview, beginPointer, beginDrag, finish, stop, resetClick, captureClick };
}
