"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, type RefObject } from "react";
import type { SchedulerScale } from "./core";

/** Store distance from the inline start so reversing direction keeps the visible time. */
export function useTimelineViewport(root: RefObject<HTMLDivElement | null>, zoom: number, virtual: boolean,
  scale: SchedulerScale, start: number, end: number, startHour: number) {
  const offset = useRef(0);
  const appliedZoom = useRef<number | undefined>(undefined);
  useLayoutEffect(() => {
    const timeline = root.current;
    const viewport = timeline?.querySelector<HTMLElement>(".c-scheduler__virtual-rows") ?? timeline?.closest<HTMLElement>(".c-scheduler__main");
    if (!timeline || !viewport) return;
    const heading = timeline.querySelector<HTMLElement>(".c-scheduler__virtual-heading");
    const direction = () => getComputedStyle(viewport).direction;
    let dir = direction();
    function synchronize() {
      if (!viewport) return;
      const next = direction();
      if (next !== dir) {
        dir = next;
        viewport.scrollLeft = dir === "rtl" ? -offset.current : offset.current;
      }
      offset.current = Math.abs(viewport.scrollLeft);
      if (heading) heading.scrollLeft = viewport.scrollLeft;
    }
    const observer = new MutationObserver(synchronize);
    for (let el: HTMLElement | null = viewport; el; el = el.parentElement)
      observer.observe(el, { attributes: true, attributeFilter: ["dir", "style", "class"] });
    viewport.addEventListener("scroll", synchronize);
    synchronize();
    return () => { viewport.removeEventListener("scroll", synchronize); observer.disconnect(); };
  }, [root, virtual]);

  useLayoutEffect(() => {
    const timeline = root.current;
    const viewport = timeline?.querySelector<HTMLElement>(".c-scheduler__virtual-rows") ?? timeline?.closest<HTMLElement>(".c-scheduler__main");
    if (!timeline || !viewport) return;
    const track = timeline.querySelector<HTMLElement>(".c-scheduler__timeline-track");
    const gutter = timeline.querySelector<HTMLElement>(".c-scheduler__resource-label")?.offsetWidth ?? 0;
    const center = Math.max(0, viewport.clientWidth - gutter) / 2;
    const oldWidth = track?.clientWidth ?? 0;
    const position = oldWidth ? (Math.abs(viewport.scrollLeft) + center) / oldWidth : 0;
    const changed = appliedZoom.current !== undefined && appliedZoom.current !== zoom;
    timeline.style.setProperty("--c-scheduler-axis-zoom", String(zoom));
    appliedZoom.current = zoom;
    if (changed && track && oldWidth) {
      const next = Math.max(0, position * track.clientWidth - center);
      viewport.scrollLeft = getComputedStyle(viewport).direction === "rtl" ? -next : next;
      viewport.dispatchEvent(new Event("scroll"));
    }
  }, [root, zoom, virtual]);

  useLayoutEffect(() => {
    const timeline = root.current;
    const viewport = timeline?.querySelector<HTMLElement>(".c-scheduler__virtual-rows") ?? timeline?.closest<HTMLElement>(".c-scheduler__main");
    const track = timeline?.querySelector<HTMLElement>(".c-scheduler__timeline-track");
    if (!viewport || !track) return;
    const focus = new Date(start);
    focus.setHours(startHour, 0, 0, 0);
    const at = scale === "hour" ? (+focus - start) / (end - start) * track.clientWidth : 0;
    viewport.scrollLeft = getComputedStyle(viewport).direction === "rtl" ? -at : at;
    viewport.dispatchEvent(new Event("scroll"));
  }, [root, virtual, scale, start, end, startHour]);
}
