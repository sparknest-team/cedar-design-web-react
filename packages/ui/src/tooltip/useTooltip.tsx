"use client";
import { useState } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { Tooltip, type TooltipProps } from "./Tooltip";

export type TooltipOptions =
  | { content: string; placement?: TooltipProps["placement"]; ellipsis?: false }
  | { ellipsis: true };

function overflowHint(node: HTMLElement) {
  const text = node.textContent ?? "";
  const pureText = node.childElementCount === 0 && text.trim() !== "";
  if (pureText && node.scrollWidth <= node.clientWidth && node.scrollHeight <= node.clientHeight) return "";
  return text;
}

/** Attach a tooltip to an existing element and render its popup in the current React tree. */
export function useTooltip(value: string | TooltipOptions) {
  const options = typeof value === "string" ? { content: value } : value;
  const [reference, setReference] = useState<HTMLElement | null>(null);
  const [active, setActive] = useState<HTMLElement | null>(null);
  const [measured, setMeasured] = useState("");
  const ellipsis = options.ellipsis === true;
  const content = ellipsis ? measured : options.content;
  const open = reference !== null && active === reference && Boolean(content);

  useLayoutEffect(() => {
    if (!reference || active !== reference || !ellipsis) return;
    const refresh = () => {
      const next = overflowHint(reference);
      setMeasured(next);
      if (!next) setActive(null);
    };
    refresh();
    const win = reference.ownerDocument.defaultView;
    const mutations = win && new win.MutationObserver(refresh);
    mutations?.observe(reference, { childList: true, characterData: true, subtree: true });
    const resize = win?.ResizeObserver && new win.ResizeObserver(refresh);
    resize?.observe(reference);
    return () => { mutations?.disconnect(); resize?.disconnect(); };
  }, [reference, active, ellipsis]);
  useLayoutEffect(() => {
    if (active && (active !== reference || !content)) setActive(null);
  }, [active, reference, content]);

  const referenceProps = ellipsis ? { ref: setReference, className: "text-ellipsis" } : { ref: setReference };
  const tooltip = reference && <Tooltip reference={reference} placement={ellipsis ? "top" : options.placement}
    open={open} restoreFocus={false} hideEmpty={false} content={content} mouseEnterDelay={0} onOpenChange={next => {
      if (!next) { setActive(null); return; }
      if (ellipsis) {
        const text = overflowHint(reference);
        setMeasured(text);
        if (!text) return;
      } else if (!content) return;
      setActive(reference);
    }}/>;
  return { referenceProps, tooltip };
}
