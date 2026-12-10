import { inertAttribute } from "../_utils/inert";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState, type ReactNode } from "react";

interface Props {
  base: string;
  open: boolean;
  animation: boolean;
  children: () => ReactNode;
}

export function BranchTransition({base,open, animation, children}:Props) {
  const element = useRef<HTMLDivElement>(null);
  const previous = useRef(open);
  const interruptedHeight = useRef<number | undefined>(undefined);
  const [retained, setRetained] = useState(open);
  if (open && !retained) setRetained(true);
  useLayoutEffect(() => {
    const startHeight = interruptedHeight.current;
    interruptedHeight.current = undefined;
    const changed = previous.current !== open;
    previous.current = open;
    const node = element.current;
    const view = node?.ownerDocument.defaultView;
    if (!changed || !animation || !node || !view || !node.animate) {
      // A disabled or unsupported transition releases its retained DOM before paint.
      // oxlint-disable-next-line react/set-state-in-effect
      if (!open) setRetained(false);
      return;
    }
    const media = view.matchMedia?.("(prefers-reduced-motion: reduce)");
    const style = view.getComputedStyle(node);
    const time = style.transitionDuration;
    const duration = Number.parseFloat(time) * (time.endsWith("ms") ? 1 : 1000);
    const from = startHeight ?? (open ? 0 : node.scrollHeight);
    const to = open ? node.scrollHeight : 0;
    if (media?.matches || !(duration > 0) || from === to) {
      // The computed CSS duration and measured height determine whether there is a leave animation.
      // oxlint-disable-next-line react/set-state-in-effect
      if (!open) setRetained(false);
      return;
    }
    const motion = node.animate([{height:from+"px"}, {height:to+"px"}],
      {duration, easing:style.transitionTimingFunction || "ease"});
    node.style.overflow = "hidden";
    let active = true;
    function finish() {
      if (!active) return;
      active = false;
      motion.cancel();
      node!.style.overflow = "visible";
      media?.removeEventListener("change",preference);
      setRetained(open);
    }
    function preference(event:MediaQueryListEvent) {
      if (event.matches) finish();
    }
    media?.addEventListener("change",preference);
    motion.onfinish = finish;
    return () => {
      media?.removeEventListener("change",preference);
      if (active) interruptedHeight.current = node.getBoundingClientRect().height;
      active = false;
      motion.onfinish = null;
      motion.cancel();
      node.style.overflow = "visible";
    };
  },[open,animation]);
  if (!open && !retained) return null;
  return <div ref={element} className={`${base}-node-list`} aria-hidden={!open || undefined}
    {...(!open && inertAttribute)} style={{overflow:"visible"}}>{children()}</div>;
}
