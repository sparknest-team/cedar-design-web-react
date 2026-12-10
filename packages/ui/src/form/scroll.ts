import scrollIntoView from "scroll-into-view-if-needed";
import type { FormScrollOptions } from "./scroll-options";
export function scrollField(node: HTMLElement, offset: number, current: () => boolean, options?: FormScrollOptions) {
  if (!current()) return;
  let consumed = false;
  const behavior = offset ? (actions: {el: Element; top: number; left: number}[]) => {
    if (consumed) return;
    consumed = true;
    for (const {el, top, left} of actions) {
      if (current()) el.scrollTo({top: top - offset, left, behavior:"smooth"});
    }
  } : options?.behavior ?? "smooth";
  scrollIntoView(node, {block: offset ? "start" : "nearest", scrollMode:"if-needed", ...options, behavior} as Parameters<typeof scrollIntoView>[1]);
}
