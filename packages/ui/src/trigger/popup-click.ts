export function listenPopupClicks(documents: Iterable<Document>, elements: Iterable<Element | null>,
  listener: (event: MouseEvent, path: EventTarget[], owner: Document) => void) {
  return listenPopupEvents("click", documents, elements, listener);
}

// A document listener cannot see the descendants of a closed shadow root.
// Resolve events at the root itself when the path is retargeted.
export function listenPopupEvents<K extends "click" | "pointerdown" | "focusin">(
  type: K,
  documents: Iterable<Document>,
  elements: Iterable<Element | null>,
  listener: (event: DocumentEventMap[K], path: EventTarget[], owner: Document) => void,
  capture = true,
) {
  const roots = new Set<ShadowRoot>();
  for (const element of elements) {
    let root = element?.getRootNode();
    while (root && "host" in root) {
      const shadow = root as ShadowRoot;
      roots.add(shadow);
      root = shadow.host.getRootNode();
    }
  }
  let active = true;
  const handled = new WeakSet<Event>();
  const pending = new Map<Event, ReturnType<typeof setTimeout>>();
  function receive(owner: Document, event: DocumentEventMap[K]) {
    if (handled.has(event)) return;
    const path = event.composedPath();
    if ([...roots].some(root => path.includes(root.host) && !path.includes(root))) {
      if (!pending.has(event)) {
        // An event on the host itself never enters its root. Keep that event
        // while allowing a root listener to handle descendant events first.
        // Native input can flush microtasks between listeners. A task
        // must wait until the event has reached the shadow root.
        const timer = setTimeout(() => {
          pending.delete(event);
          if (!active || handled.has(event)) return;
          handled.add(event);
          listener(event, path, owner);
        }, 0);
        pending.set(event, timer);
      }
      return;
    }
    const timer = pending.get(event);
    if (timer !== undefined) {clearTimeout(timer); pending.delete(event);}
    handled.add(event);
    listener(event, path, owner);
  }
  const cleanups: (() => void)[] = [];
  for (const target of new Set<Document | ShadowRoot>([...documents, ...roots])) {
    const owner = target.nodeType === 9 ? target as Document : target.ownerDocument!;
    const handle = (event: Event) => receive(owner, event as DocumentEventMap[K]);
    target.addEventListener(type, handle, capture);
    cleanups.push(() => target.removeEventListener(type, handle, capture));
  }
  return () => {
    active = false;
    for (const timer of pending.values()) clearTimeout(timer);
    pending.clear();
    for (const cleanup of cleanups) cleanup();
  };
}
