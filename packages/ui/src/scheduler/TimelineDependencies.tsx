"use client";
import { useId, useEffect, useState, type RefObject } from "react";
import type { SchedulerDependency, SchedulerEvent } from "./core";

interface Connection { id: string; d: string; label: string }

export function TimelineDependencies({ timeline, events, dependencies }: {
  timeline: RefObject<HTMLDivElement | null>;
  events: readonly SchedulerEvent[];
  dependencies: readonly SchedulerDependency[];
}) {
  const marker = "scheduler-arrow-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [paths, setPaths] = useState<Connection[]>([]);
  useEffect(() => {
    const root = timeline.current;
    const main = root?.closest<HTMLElement>(".c-scheduler__main");
    const win = root?.ownerDocument.defaultView;
    if (!root || !main || !win) return;
    const titles = new Map(events.map(event => [event.id, event.title]));
    const ids = new Set(dependencies.flatMap(edge => [edge.fromId, edge.toId]));
    let frame = 0, active = true;
    function measure() {
      frame = 0;
      if (!active || !root || !main) return;
      const bounds = root.getBoundingClientRect();
      const clip = (root.querySelector(".c-scheduler__virtual-rows") ?? main).getBoundingClientRect();
      const targets = new Map<string, DOMRect>();
      for (const node of root.querySelectorAll<HTMLElement>("[data-scheduler-event-id]")) {
        const id = node.dataset.schedulerEventId!;
        if (!ids.has(id)) continue;
        const rect = node.getBoundingClientRect();
        if (rect.right > clip.left && rect.left < clip.right && rect.bottom > clip.top && rect.top < clip.bottom)
          targets.set(id, rect);
      }
      const rtl = getComputedStyle(root).direction === "rtl";
      function x(rect: DOMRect, edge: string) {
        return ((edge === "start") !== rtl ? rect.left : rect.right) - bounds.left;
      }
      const next: Connection[] = [];
      for (const {id, fromId, toId, type = "finish-to-start"} of dependencies) {
        const from = targets.get(fromId), to = targets.get(toId);
        if (!from || !to) continue;
        const [a, b] = type.split("-to-");
        const x1 = x(from, a!), x2 = x(to, b!);
        const y1 = from.top + from.height / 2 - bounds.top, y2 = to.top + to.height / 2 - bounds.top;
        next.push({id, d: `M ${x1} ${y1} H ${(x1+x2)/2} V ${y2} H ${x2}`, label: (titles.get(fromId) ?? fromId) + " → " + (titles.get(toId) ?? toId)});
      }
      setPaths(previous => previous.length === next.length && previous.every((item,i) =>
        item.id === next[i]!.id && item.d === next[i]!.d && item.label === next[i]!.label) ? previous : next);
    }
    function schedule() {
      if (active && !frame) frame = win!.requestAnimationFrame(measure);
    }
    const resize = win.ResizeObserver && new win.ResizeObserver(schedule);
    resize?.observe(root);
    resize?.observe(main);
    const mutations = new win.MutationObserver(records => {
      const affectsLayout = records.some(record => {
        const target = record.target.nodeType === 1 ? record.target as Element : record.target.parentElement;
        if (target?.closest(".c-scheduler__dependency-layer")) return false;
        if (record.type !== "childList") return true;
        return [...record.addedNodes, ...record.removedNodes].some(node =>
          node.nodeType !== 1 || !(node as Element).matches(".c-scheduler__dependency-layer"));
      });
      if (affectsLayout) schedule();
    });
    mutations.observe(root, { childList: true, subtree: true, attributes: true, characterData: true });
    for (let node: HTMLElement | null = root.parentElement; node; node = node.parentElement)
      mutations.observe(node, { attributes: true, attributeFilter: ["dir", "style", "class"] });
    main.addEventListener("scroll", schedule, true);
    win.addEventListener("resize", schedule);
    schedule();
    return () => {
      active = false;
      win.cancelAnimationFrame(frame);
      mutations.disconnect();
      resize?.disconnect();
      main.removeEventListener("scroll", schedule, true);
      win.removeEventListener("resize", schedule);
    };
  }, [timeline, events, dependencies]);
  if (!paths.length) return null;
  return <svg className="c-scheduler__dependency-layer" width="100%" height="100%" role="img" aria-label={paths.map(path => path.label).join("; ")}>
    <defs><marker id={marker} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
    </marker></defs>
    {paths.map(path => <path key={path.id} d={path.d} markerEnd={"url(#"+marker+")"} fill="none"><title>{path.label}</title></path>)}
  </svg>;
}
