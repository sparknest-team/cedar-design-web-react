"use client";
import { useConfig } from "../config-provider/context";
import { createNamespace } from "../_utils/constant";
import { forwardRef } from "react";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import {
  skeletonProps,
  skeletonLineProps,
  skeletonShapeProps,
  type SkeletonProps,
  type SkeletonLineProps,
  type SkeletonShapeProps,
  type SkeletonSize,
} from "./props";

function finiteNumber(value: SkeletonSize) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
function length(value: SkeletonSize | undefined) {
  if (typeof value === "string" && /^[-+]?\d+$/.test(value))
    return value + "px";
  return value;
}
const SkeletonControl = forwardRef<HTMLDivElement, SkeletonProps>(
  function Skeleton(
    {
      loading = true,
      animation = true,
      title,
      card,
      avatar,
      fullscreen,
      fullscreenZIndex = skeletonProps.fullscreenZIndex.default,
      titleWidth,
      cardHeight,
      avatarSize,
      rows = skeletonProps.rows.default,
      rowsWidth = [],
      template,
      children,
      className,
      ...attrs
    },
    ref,
  ) {
    const { n } = createNamespace("skeleton", useConfig().prefixCls);
    const shimmer = <span className={n("shimmer")} />;
    const total = Math.max(0, Math.floor(finiteNumber(rows)));
    return (
      <div
        {...attrs}
        ref={ref}
        aria-busy={loading}
        className={[
          n(),
          animation && n("--animation"),
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {!loading ? (
          children
        ) : fullscreen ? (
          <div
            className={n("fullscreen")}
            aria-hidden
            style={{ zIndex: finiteNumber(fullscreenZIndex) }}
          >
            {shimmer}
          </div>
        ) : (
          (template ?? (
            <div className={n("content")} aria-hidden>
              {card && (
                <div
                  className={n("card")}
                  style={{ height: length(cardHeight) }}
                >
                  {shimmer}
                </div>
              )}
              {(avatar || title || total > 0) && (
                <div className={n("article")}>
                  {avatar && (
                    <div
                      className={n("avatar")}
                      style={{
                        width: length(avatarSize),
                        height: length(avatarSize),
                      }}
                    >
                      {shimmer}
                    </div>
                  )}
                  {(title || total > 0) && (
                    <div className={n("section")}>
                      {title && (
                        <div
                          className={n("title")}
                          style={{ width: length(titleWidth) }}
                        >
                          {shimmer}
                        </div>
                      )}
                      {Array.from({ length: total }, (_, i) => (
                        <div
                          key={i}
                          className={n("row")}
                          style={{ width: length(rowsWidth[i]) }}
                        >
                          {shimmer}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    );
  },
);
const LineControl = forwardRef<HTMLUListElement, SkeletonLineProps>(
  function SkeletonLine(
    {
      rows = 1,
      widths = [],
      lineHeight = 20,
      lineSpacing = 15,
      className,
      ...attrs
    },
    ref,
  ) {
    const { n } = createNamespace("skeleton-line", useConfig().prefixCls);
    return (
      <ul
        {...attrs}
        ref={ref}
        aria-hidden
        className={[n(), className].filter(Boolean).join(" ")}
      >
        {Array.from(
          { length: Number.isFinite(rows) ? Math.max(0, Math.floor(rows)) : 0 },
          (_, i) => (
            <li
              key={i}
              className={n("row")}
              style={{
                height: lineHeight,
                width: length(widths[i]),
                marginTop: i ? lineSpacing : undefined,
              }}
            />
          ),
        )}
      </ul>
    );
  },
);
const ShapeControl = forwardRef<HTMLDivElement, SkeletonShapeProps>(
  function SkeletonShape(
    { shape = "square", size = "md", className, ...attrs },
    ref,
  ) {
    const { n } = createNamespace("skeleton-shape", useConfig().prefixCls);
    return (
      <div
        {...attrs}
        ref={ref}
        aria-hidden
        className={[
          n(),
          n("--" + shape),
          n("--" + size),
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      />
    );
  },
);

export const SkeletonLine = withPropsDefaults<
  SkeletonLineProps,
  HTMLUListElement
>(LineControl, skeletonLineProps);
export const SkeletonShape = withPropsDefaults<
  SkeletonShapeProps,
  HTMLDivElement
>(ShapeControl, skeletonShapeProps);
export const Skeleton = Object.assign(
  withPropsDefaults<SkeletonProps, HTMLDivElement>(
    SkeletonControl,
    skeletonProps,
  ),
  {
    Line: SkeletonLine,
    Shape: SkeletonShape,
  },
);
