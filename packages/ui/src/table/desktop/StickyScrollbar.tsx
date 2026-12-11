"use client";
import { useLayoutEffect } from "../../_utils/use-layout-effect";
import { useRef, useState, type KeyboardEvent } from "react";
import { Scrollbar, type ScrollbarInstance } from "../../scrollbar";

interface StickyScrollbarProps {
  body?: HTMLElement | null;
  direction: "ltr" | "rtl";
  active: boolean;
  layoutWidth: number;
}

export function StickyScrollbar({body, direction, active, layoutWidth}: StickyScrollbarProps) {
  const rail = useRef<ScrollbarInstance>(null);
  const synchronized = useRef<number | undefined>(undefined);
  const [size, setSize] = useState({visible: 0, total: 0});
  useLayoutEffect(() => {
    if (!body) return;
    function measure() {
      if (!body) return;
      const visible = body.clientWidth, total = body.scrollWidth;
      setSize(prev => prev.visible === visible && prev.total === total ? prev : {visible, total});
    }
    measure();
    const win = body.ownerDocument.defaultView;
    const observer = win?.ResizeObserver && new win.ResizeObserver(measure);
    observer?.observe(body);
    if (body.firstElementChild) observer?.observe(body.firstElementChild);
    win?.addEventListener("resize", measure);
    return () => { observer?.disconnect(); win?.removeEventListener("resize", measure); };
  }, [body, layoutWidth]);
  useLayoutEffect(() => {
    const el = rail.current?.containerRef;
    if (!body || !el) return;
    const sync = () => {
      el.scrollLeft = body.scrollLeft;
      synchronized.current = el.scrollLeft;
    };
    sync();
    body.addEventListener("scroll", sync, {passive: true});
    return () => body.removeEventListener("scroll", sync);
  }, [body, direction, size]);
  function scrollBody(fromKeyboard = false) {
    const el = rail.current?.containerRef;
    if (!el || !body || (!fromKeyboard && el.scrollLeft === synchronized.current)) return;
    synchronized.current = undefined;
    if (Math.abs(body.scrollLeft - el.scrollLeft) > 0.5) body.scrollTo({left: el.scrollLeft});
  }
  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || !["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
    event.preventDefault();
    const el = event.currentTarget;
    const sign = direction === "rtl" ? -1 : 1;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const offset = event.key === "Home" ? 0 : event.key === "End" ? max :
      sign * (el.scrollLeft + (event.key === "ArrowRight" ? 40 : -40));
    el.scrollLeft = sign * Math.max(0, Math.min(max, offset));
    scrollBody(true);
  }
  if (!body || size.total <= size.visible) return null;
  return <Scrollbar ref={rail} dir={direction} disableVertical
    outerClass={["c-table__sticky-scrollbar", {"c-table--scrollbar-active": active}]}
    outerStyle={{width: size.visible}} className="c-table__sticky-scrollbar-viewport"
    tabIndex={0} role="region" aria-label="Scroll table horizontally" onKeyDown={keyboard} onScroll={() => scrollBody()}>
    <div className="c-table__sticky-scrollbar-content" style={{width: size.total}}/>
  </Scrollbar>;
}
