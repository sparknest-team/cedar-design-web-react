/** Track the gesture on its owner document so scrolling can move the source out of view. */
export function trackTimelinePointer(
  origin: HTMLElement,
  pointer: PointerEvent,
  move: (x: number, y: number) => void,
  drop: (x: number, y: number) => void,
  end: () => void,
) {
  const doc = origin.ownerDocument;
  const win = doc.defaultView!;
  const viewport = origin.closest<HTMLElement>(".c-scheduler__virtual-rows, .c-scheduler__main");
  let x = pointer.clientX, y = pointer.clientY;
  let active = true, moved = false, frame = 0;

  const touch = pointer.pointerType === "touch";
  let armed = !touch;
  const holdTimer = touch ? win.setTimeout(() => { if (active) armed = true; }, 350) : undefined;

  // Let the browser pan on a swipe. Once the hold activates, keep subsequent
  // touch moves in this gesture instead of handing them to the scroller.
  function onTouchMove(event: TouchEvent) {
    if (!active || !touch) return;
    if (event.touches.length > 1) stop();
    else if (active && armed && event.cancelable) event.preventDefault();
  }

  function edge(position: number, start: number, finish: number) {
    if (position < start || position > finish) return 0;
    if (position < start + 40) return -12 * (1 - (position - start) / 40);
    if (position > finish - 40) return 12 * (1 - (finish - position) / 40);
    return 0;
  }

  function tick() {
    frame = 0;
    if (!active || !viewport) return;
    const rect = viewport.getBoundingClientRect();
    const dx = edge(x, rect.left, rect.right), dy = edge(y, rect.top, rect.bottom);
    if (!dx && !dy) return;
    const left = viewport.scrollLeft, top = viewport.scrollTop;
    viewport.scrollLeft += dx;
    viewport.scrollTop += dy;
    if (left === viewport.scrollLeft && top === viewport.scrollTop) return;
    move(x, y);
    if (active) frame = win.requestAnimationFrame(tick);
  }

  function onMove(event: PointerEvent) {
    if (!active || event.pointerId !== pointer.pointerId) return;
    x = event.clientX;
    y = event.clientY;
    const distance = Math.hypot(x - pointer.clientX, y - pointer.clientY);
    if (!armed) {
      if (distance >= 8) stop();
      return;
    }
    if (!moved && distance < 5) return;
    moved = true;
    event.preventDefault();
    move(x, y);
    if (active && !frame) frame = win.requestAnimationFrame(tick);
  }

  function stop() {
    if (!active) return;
    active = false;
    win.clearTimeout(holdTimer);
    win.cancelAnimationFrame(frame);
    doc.removeEventListener("pointermove", onMove, true);
    doc.removeEventListener("pointerup", onUp, true);
    doc.removeEventListener("pointercancel", onCancel, true);
    doc.removeEventListener("keydown", onKey);
    win.removeEventListener("blur", stop);
    end();
  }

  function onUp(event: PointerEvent) {
    if (!active || event.pointerId !== pointer.pointerId) return;
    try {
      if (moved) drop(event.clientX, event.clientY);
    } finally {
      stop();
    }
  }

  function onCancel(event: PointerEvent) {
    if (event.pointerId === pointer.pointerId) stop();
  }

  function onKey(event: KeyboardEvent) {
    if (event.key === "Escape") stop();
  }

  doc.addEventListener("pointermove", onMove, { capture: true, passive: false });
  doc.addEventListener("pointerup", onUp, true);
  doc.addEventListener("pointercancel", onCancel, true);
  doc.addEventListener("keydown", onKey);
  win.addEventListener("blur", stop);
  return Object.assign(stop, { onTouchMove });
}
