import type { RefObject } from "react";

// One owner-document gesture; the caller cancels it when its axis or constraints change.
export function beginResizeGesture(
  active: RefObject<(() => void) | undefined>,
  node: HTMLElement,
  event: MouseEvent,
  cursor: string,
  move: (dx: number, dy: number, event: MouseEvent) => void,
  finish: (event: MouseEvent) => void,
  start?: (event: MouseEvent) => void,
) {
  const owner = node.ownerDocument;
  const view = owner.defaultView;
  if (
    !view ||
    active.current ||
    event.button !== 0 ||
    ("isPrimary" in event && event.isPrimary === false) ||
    (event.type === "mousedown" && "PointerEvent" in view)
  )
    return;
  event.preventDefault();
  const id =
    event.type === "pointerdown"
      ? (event as PointerEvent).pointerId
      : undefined;
  const kind = id === undefined ? "mouse" : "pointer";
  const body = owner.body,
    oldCursor = body.style.cursor;
  const endings = [
    kind + "up",
    "contextmenu",
    "blur",
    ...(id === undefined ? [] : ["pointercancel"]),
  ];
  function matches(e: Event) {
    return (
      !e.type.startsWith("pointer") || (e as PointerEvent).pointerId === id
    );
  }
  function onMove(e: Event) {
    if (active.current !== end || !matches(e)) return;
    if (!node.isConnected || node.ownerDocument !== owner) {
      end();
      return;
    }
    const m = e as MouseEvent;
    move(m.clientX - event.clientX, m.clientY - event.clientY, m);
  }
  function end(e?: Event) {
    if (active.current !== end || (e && !matches(e))) return;
    active.current = undefined;
    view!.removeEventListener(kind + "move", onMove);
    for (const type of endings) view!.removeEventListener(type, end);
    if (body.style.cursor === cursor)
      body.style.setProperty("cursor", oldCursor);
    finish(e && "clientX" in e ? (e as MouseEvent) : event);
  }
  active.current = end;
  try {
    start?.(event);
  } catch (error) {
    if (active.current === end) active.current = undefined;
    throw error;
  }
  if (active.current !== end) return;
  body.style.setProperty("cursor", cursor);
  view.addEventListener(kind + "move", onMove);
  for (const type of endings) view.addEventListener(type, end);
}

export function cancelResizeGesture(active: RefObject<(() => void) | undefined>) {
  active.current?.();
}
