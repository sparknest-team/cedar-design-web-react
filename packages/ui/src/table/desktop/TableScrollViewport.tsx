"use client";
import type { ComponentProps, HTMLAttributes, Ref } from "react";
import { ScrollbarSurface, type ScrollbarProps } from "../../scrollbar/Scrollbar";

export interface TableScrollViewportProps extends HTMLAttributes<HTMLDivElement> {
  scrollbar?: boolean | ScrollbarProps;
  viewportRef?: Ref<HTMLDivElement>;
}

export function TableScrollViewport({scrollbar = true, viewportRef, onScroll, className, style, ...attrs}: TableScrollViewportProps) {
  const config = typeof scrollbar === "object" ? scrollbar : undefined;
  const scrollProps: ComponentProps<typeof ScrollbarSurface> = {
    ...config, ...attrs, native: !scrollbar, viewportRef,
    className: [className, config?.className].filter(Boolean).join(" "),
    style: {...config?.style, ...style},
    onScrollCapture: event => {
      config?.onScrollCapture?.(event);
      attrs.onScrollCapture?.(event);
      if (event.target === event.currentTarget) onScroll?.(event);
    },
  };
  return <ScrollbarSurface {...scrollProps}/>;
}
