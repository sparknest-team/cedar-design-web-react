import { useRef, type KeyboardEvent } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { canRestoreFocus, resolveFocusedElement } from "../_utils/focusable";
import { isEditable } from "../_utils/is-editable";

const gridControls = [
  "button.c-scheduler__event",
  "button.c-scheduler__event-button",
  "button.c-scheduler__month-date",
  "button.c-scheduler__month-more",
  "button.c-scheduler__overlap-more",
  ".c-scheduler__all-day[tabindex='0']",
  "button[data-scheduler-date]",
].join(",");
const editorTriggers = gridControls + ",.c-scheduler__toolbar button";

function controlIn(root: HTMLElement, target: EventTarget, selector: string) {
  const control = (target as Element).closest?.<HTMLElement>(selector);
  return control?.closest(".c-scheduler") === root ? control : undefined;
}

function isAvailable(control: HTMLElement) {
  return control.tabIndex >= 0 && control.getAttribute("aria-disabled") !== "true" && canRestoreFocus(control);
}

function nearestControl(root: HTMLElement, score: (bounds: DOMRect, control: HTMLElement) => number) {
  let nearest: HTMLElement | undefined;
  let bestScore = Infinity;
  for (const control of root.querySelectorAll<HTMLElement>(gridControls)) {
    if (control.closest(".c-scheduler") !== root) continue;
    const bounds = control.getBoundingClientRect();
    if (!bounds.width && !bounds.height) continue;
    const distance = score(bounds, control);
    if (distance < bestScore && isAvailable(control)) {
      bestScore = distance;
      nearest = control;
    }
  }
  return nearest;
}

export function useSchedulerKeyboard(root: HTMLElement | null, editorOpen: boolean) {
  const trigger = useRef<{ element: HTMLElement; bounds: DOMRect } | null>(null);
  const wasOpen = useRef(false);
  useLayoutEffect(() => {
    const closed = wasOpen.current && !editorOpen;
    wasOpen.current = editorOpen;
    if (!closed || !root) return;
    const origin = trigger.current;
    trigger.current = null;
    let cancelled = false;
    // Let Drawer restore its opener and React finish its commit first.
    queueMicrotask(() => {
      if (cancelled || !canRestoreFocus(root)) return;
      const doc = root.ownerDocument;
      const focused = resolveFocusedElement(doc.activeElement);
      if (focused && focused !== doc.body && focused !== doc.documentElement) return;
      const nearest = origin && (root.contains(origin.element) && isAvailable(origin.element)
        ? origin.element
        : nearestControl(root, bounds => Math.abs(bounds.left - origin.bounds.left) + Math.abs(bounds.top - origin.bounds.top)));
      (nearest ?? root).focus({ preventScroll: true });
    });
    return () => { cancelled = true; };
  }, [root, editorOpen]);

  return {
    remember(target: EventTarget) {
      if (!root || editorOpen) return;
      const element = controlIn(root, target, editorTriggers);
      if (element && isAvailable(element)) trigger.current = { element, bounds: element.getBoundingClientRect() };
    },
    navigate(event: KeyboardEvent<HTMLElement>) {
      if (!root || editorOpen || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const { key } = event;
      const horizontal = key === "ArrowLeft" || key === "ArrowRight";
      if (!horizontal && key !== "ArrowUp" && key !== "ArrowDown") return;
      const current = controlIn(root, event.target, gridControls);
      if (!current || !isAvailable(current) || isEditable(event.target as HTMLElement)) return;
      const origin = current.getBoundingClientRect();
      const forward = key === "ArrowRight" || key === "ArrowDown";
      const next = nearestControl(root, (bounds, control) => {
        if (current === control) return Infinity;
        const x = bounds.left + bounds.width / 2 - (origin.left + origin.width / 2);
        const y = bounds.top + bounds.height / 2 - (origin.top + origin.height / 2);
        const primary = horizontal ? x : y;
        if (forward ? primary <= 0 : primary >= 0) return Infinity;
        return Math.abs(primary) + 2 * Math.abs(horizontal ? y : x);
      });
      if (!next) return;
      event.preventDefault();
      next.focus();
    },
  };
}
