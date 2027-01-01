"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { imagePreviewGroupProps } from "./props";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type ReactNode,
  type TransitionEvent,
} from "react";
import {
  ImagePreview,
  type ImagePreviewProps,
  type ImagePreviewInstance,
  type ImagePreviewImageSlotProps,
  type ImagePreviewResolveUrlContext,
  type ImagePreviewUrlAction,
} from "./ImagePreview";
import {
  ImageGroupContext,
  useImageGroup,
  type ImageGroupOptions,
} from "./group-state";
import { useI18n } from "../locale/runtime";
import { imageDefault } from "../locale/defaults/image";
const base = "c-image-preview";
export interface ImagePreviewGroupResolveUrlContext {
  src?: string;
  index: number;
  action: ImagePreviewUrlAction;
}
export type ImagePreviewGroupResolveUrl = (
  context: ImagePreviewGroupResolveUrlContext,
) => string | undefined | Promise<string | undefined>;
export interface ImagePreviewGroupDownloadContext {
  url: string | undefined;
  index: number;
}
export type ImagePreviewGroupBeforeDownload = (
  context: ImagePreviewGroupDownloadContext,
) => boolean | void | Promise<boolean | void>;
export interface ImagePreviewGroupSlots {
  children?: ReactNode;
  indicator?: (info: { index: number; length: number }) => ReactNode;
  actions?: (info: { url: string | undefined; index: number }) => ReactNode;
  extra?: (info: { url: string | undefined; index: number }) => ReactNode;
}
export interface ImagePreviewGroupProps
  extends
    Omit<
      ImagePreviewProps,
      | "src"
      | "image"
      | "overlay"
      | "actions"
      | "extra"
      | "onLongPress"
      | "onPrev"
      | "onNext"
      | "resolveUrl"
      | "beforeDownload"
      | "onDownload"
    >,
    ImageGroupOptions,
    ImagePreviewGroupSlots {
  resolveUrl?: ImagePreviewGroupResolveUrl;
  beforeDownload?: ImagePreviewGroupBeforeDownload;
  onDownload?: (context: ImagePreviewGroupDownloadContext) => void;
  onLongPress?: (index: number) => void;
}
export interface ImagePreviewGroupInstance extends Omit<
  ImagePreviewInstance,
  "open"
> {
  open(index?: number): void;
  prev(): void;
  next(): void;
  to(index: number): void;
}
function transitionTime(node: HTMLElement) {
  const style = node.ownerDocument.defaultView?.getComputedStyle(node);
  if (!style?.transitionProperty) return 400;
  let duration = 0;
  const times = (list: string) =>
    list.split(",").map((t) => {
      const m = t.trim().match(/^(-?\d*\.?\d+)(ms|s)$/);
      return m ? Number(m[1]) * (m[2] === "s" ? 1000 : 1) : NaN;
    });
  const spans = times(style.transitionDuration),
    delays = times(style.transitionDelay);
  style.transitionProperty.split(",").forEach((prop, i) => {
    if (["all", "transform"].includes(prop.trim()))
      duration = Math.max(
        0,
        spans[i % spans.length] + delays[i % delays.length],
      );
  });
  return Number.isFinite(duration) ? duration : 400;
}
const ImagePreviewGroupBase = forwardRef<
  ImagePreviewGroupInstance,
  ImagePreviewGroupProps
>(function ImagePreviewGroup(
  {
    children,
    indicator,
    actions,
    extra,
    images,
    value,
    defaultValue,
    open,
    defaultOpen,
    loop = false,
    resolveUrl,
    beforeDownload,
    onDownload,
    onChange,
    onOpenChange,
    onLongPress,
    ...previewProps
  },
  ref,
) {
  const group = useImageGroup({
    images,
    value,
    defaultValue,
    open,
    defaultOpen,
    loop,
    onChange,
    onOpenChange,
  });
  const { urls, entries, dataMode, value: index, isOpen } = group;
  const [resolvedUrls, setResolvedUrls] = useState<Record<number, string>>({});
  const [urlSession, setUrlSession] = useState({ urls, resolveUrl });
  if (
    urlSession.resolveUrl !== resolveUrl ||
    urlSession.urls.length !== urls.length ||
    urlSession.urls.some((u, i) => u !== urls[i])
  ) {
    setUrlSession({ urls, resolveUrl });
    setResolvedUrls({});
  }
  const retriedIndicesRef = useRef(new Set<number>());
  const attemptedOpenResolveRef = useRef(new Set<number>());
  const inFlightIndicesRef = useRef(new Set<number>());
  const groupResolveGenRef = useRef(0);
  const wasOpenRef = useRef(isOpen);
  const prevSourcesRef = useRef({
    urls,
    resolveUrl,
    childEntries: dataMode
      ? []
      : entries.map((e) => ({ id: e.id, url: e.url, resolveUrl: e.resolveUrl })),
  });
  useLayoutEffect(() => {
    const prev = prevSourcesRef.current;
    const nextChildEntries = dataMode
      ? []
      : entries.map((e) => ({ id: e.id, url: e.url, resolveUrl: e.resolveUrl }));
    const urlsChanged =
      prev.urls.length !== urls.length ||
      prev.urls.some((u, i) => u !== urls[i]);
    const resolversChanged =
      prev.resolveUrl !== resolveUrl ||
      prev.childEntries.length !== nextChildEntries.length ||
      nextChildEntries.some(
        (item, i) =>
          item.id !== prev.childEntries[i]?.id ||
          item.url !== prev.childEntries[i]?.url ||
          item.resolveUrl !== prev.childEntries[i]?.resolveUrl,
      );
    prevSourcesRef.current = {
      urls,
      resolveUrl,
      childEntries: nextChildEntries,
    };
    if (urlsChanged || resolversChanged) {
      setResolvedUrls((current) =>
        Object.keys(current).length > 0 ? {} : current,
      );
      retriedIndicesRef.current.clear();
      attemptedOpenResolveRef.current.clear();
      inFlightIndicesRef.current.clear();
      groupResolveGenRef.current++;
    }
    const openedNow = isOpen && !wasOpenRef.current;
    wasOpenRef.current = isOpen;
    if (!isOpen) {
      if (inFlightIndicesRef.current.size > 0) {
        for (const pendingIdx of inFlightIndicesRef.current) {
          attemptedOpenResolveRef.current.delete(pendingIdx);
        }
        inFlightIndicesRef.current.clear();
        groupResolveGenRef.current++;
      }
      retriedIndicesRef.current.clear();
    } else if (openedNow) {
      retriedIndicesRef.current.clear();
    }
  }, [isOpen, urls, entries, dataMode, resolveUrl]);
  useLayoutEffect(() => {
    const gen = groupResolveGenRef;
    const retried = retriedIndicesRef.current;
    const attempted = attemptedOpenResolveRef.current;
    const inFlight = inFlightIndicesRef.current;
    return () => {
      gen.current++;
      retried.clear();
      attempted.clear();
      inFlight.clear();
    };
  }, []);
  const effectiveUrlAt = (idx: number) => resolvedUrls[idx] ?? urls[idx];
  const currentEffectiveUrl = effectiveUrlAt(index);
  const activeEntry = dataMode ? undefined : entries[index];
  useLayoutEffect(() => {
    if (!isOpen || urls.length === 0) return;
    if (attemptedOpenResolveRef.current.has(index)) return;
    const entry = dataMode ? undefined : entries[index];
    const childResolve = entry?.resolveUrl;
    if (!childResolve && !resolveUrl) return;
    attemptedOpenResolveRef.current.add(index);
    const gen = groupResolveGenRef.current;
    const targetIndex = index;
    const baseSrc = urls[targetIndex] || undefined;
    let result: string | undefined | Promise<string | undefined>;
    try {
      result = childResolve
        ? childResolve({ src: baseSrc, action: "preview" })
        : resolveUrl!({
            src: baseSrc,
            index: targetIndex,
            action: "preview",
          });
    } catch {
      attemptedOpenResolveRef.current.delete(targetIndex);
      return;
    }
    if (
      result &&
      typeof (result as PromiseLike<string | undefined>).then === "function"
    ) {
      inFlightIndicesRef.current.add(targetIndex);
      Promise.resolve(result).then(
        (next) => {
          if (groupResolveGenRef.current !== gen) return;
          inFlightIndicesRef.current.delete(targetIndex);
          if (!next) {
            if (!baseSrc) attemptedOpenResolveRef.current.delete(targetIndex);
            return;
          }
          setResolvedUrls((prev) =>
            prev[targetIndex] === next ? prev : { ...prev, [targetIndex]: next },
          );
        },
        () => {
          if (groupResolveGenRef.current !== gen) return;
          inFlightIndicesRef.current.delete(targetIndex);
          attemptedOpenResolveRef.current.delete(targetIndex);
        },
      );
    } else if (result) {
      const next = result as string;
      setResolvedUrls((prev) =>
        prev[targetIndex] === next ? prev : { ...prev, [targetIndex]: next },
      );
    } else if (!baseSrc) {
      attemptedOpenResolveRef.current.delete(targetIndex);
    }
  }, [isOpen, index, urls, entries, dataMode, resolveUrl]);
  function handleSlideError(logicalIndex: number, failedSrc: string | undefined) {
    if (retriedIndicesRef.current.has(logicalIndex)) return;
    const entry = dataMode ? undefined : entries[logicalIndex];
    const childResolve = entry?.resolveUrl;
    if (!childResolve && !resolveUrl) return;
    retriedIndicesRef.current.add(logicalIndex);
    const gen = groupResolveGenRef.current;
    const clearBroken = () => {
      attemptedOpenResolveRef.current.delete(logicalIndex);
      setResolvedUrls((prev) => {
        if (!(logicalIndex in prev)) return prev;
        const next = { ...prev };
        delete next[logicalIndex];
        return next;
      });
    };
    let result: string | undefined | Promise<string | undefined>;
    try {
      result = childResolve
        ? childResolve({
            src: failedSrc,
            action: "preview",
          })
        : resolveUrl!({
            src: failedSrc,
            index: logicalIndex,
            action: "preview",
          });
    } catch {
      clearBroken();
      return;
    }
    if (
      result &&
      typeof (result as PromiseLike<string | undefined>).then === "function"
    ) {
      Promise.resolve(result).then(
        (next) => {
          if (groupResolveGenRef.current !== gen) return;
          if (!next || next === failedSrc) {
            clearBroken();
            return;
          }
          attemptedOpenResolveRef.current.add(logicalIndex);
          setResolvedUrls((prev) => ({ ...prev, [logicalIndex]: next }));
        },
        () => {
          if (groupResolveGenRef.current !== gen) return;
          clearBroken();
        },
      );
    } else {
      const next = result as string | undefined;
      if (next && next !== failedSrc) {
        attemptedOpenResolveRef.current.add(logicalIndex);
        setResolvedUrls((prev) => ({ ...prev, [logicalIndex]: next }));
      } else {
        clearBroken();
      }
    }
  }
  const length = urls.length,
    cyclic = loop && length > 1;
  const canonical = (cyclic ? length : 0) + index;
  const [track, setTrack] = useState<HTMLDivElement | null>(null);
  const [rtl, setRtl] = useState(previewProps.dir === "rtl");
  const [visual, setVisual] = useState({ index: canonical, instant: true });
  const preview = useRef<ImagePreviewInstance>(null);
  const intent = useRef<{ from: number; to: number; delta: number } | null>(
    null,
  );
  const previous = useRef({ urls, index, isOpen, cyclic, rtl });
  const started = useRef<number | undefined>(undefined);
  const { t } = useI18n(imageDefault);
  useLayoutEffect(() => {
    if (!track) return;
    const view = track.ownerDocument.defaultView;
    if (!view) return;
    const update = () =>
      setRtl(
        (view.getComputedStyle(track).direction ||
          track.closest("[dir]")?.getAttribute("dir")) === "rtl",
      );
    update();
    const observer = new view.MutationObserver(update);
    for (let el: Element | null = track; el; el = el.parentElement)
      observer.observe(el, {
        attributes: true,
        attributeFilter: ["dir", "style", "class"],
      });
    return () => observer.disconnect();
  }, [track, previewProps.dir, previewProps.popupContainer]);
  useLayoutEffect(() => {
    const old = previous.current;
    previous.current = { urls, index, isOpen, cyclic, rtl };
    const nav = intent.current;
    intent.current = null;
    if (
      old.isOpen !== isOpen ||
      old.cyclic !== cyclic ||
      old.rtl !== rtl ||
      old.urls.length !== length ||
      old.urls.some((u, i) => u !== urls[i])
    ) {
      setVisual({ index: canonical, instant: true });
    } else if (old.index !== index) {
      preview.current?.reset();
      if (nav && nav.from === old.index && nav.to === index) {
        setVisual((v) => ({
          index:
            cyclic && nav.delta
              ? (v.index + nav.delta + 3 * length) % (3 * length)
              : canonical,
          instant: false,
        }));
      } else setVisual({ index: canonical, instant: true });
    }
  }, [urls, index, isOpen, cyclic, rtl, length, canonical, visual]);
  useLayoutEffect(() => {
    if (!track || !isOpen) return;
    const view = track.ownerDocument.defaultView;
    if (!view) return;
    if (visual.instant) {
      let second: number | undefined;
      const release = () =>
        setVisual((v) => (v === visual ? { ...v, instant: false } : v));
      if (!view.requestAnimationFrame) {
        release();
        return;
      }
      const first = view.requestAnimationFrame(() => {
        second = view.requestAnimationFrame(release);
      });
      return () => {
        view.cancelAnimationFrame(first);
        if (second !== undefined) view.cancelAnimationFrame(second);
      };
    }
    if (visual.index === canonical) return;
    started.current = view.performance.now();
    const timer = view.setTimeout(
      () => setVisual({ index: canonical, instant: true }),
      transitionTime(track),
    );
    return () => {
      view.clearTimeout(timer);
      started.current = undefined;
    };
  }, [track, isOpen, visual, canonical]);
  function transitionEnd(e: TransitionEvent) {
    if (
      isOpen &&
      started.current !== undefined &&
      e.target === track &&
      e.propertyName === "transform" &&
      (!e.timeStamp || e.timeStamp >= started.current)
    )
      setVisual({ index: canonical, instant: true });
  }
  function navigate(to: number, delta = 0) {
    const current = group.getCurrentValue();
    if (!Number.isInteger(to) || to < 0 || to >= length || to === current) return;
    intent.current = { from: current, to, delta };
    group.to(to);
    // A controlled parent may decline this request; expire the unused animation intent.
    setVisual((v) => ({ ...v }));
  }
  const prev = () => {
    const current = group.getCurrentValue();
    navigate(current === 0 && cyclic ? length - 1 : current - 1, -1);
  };
  const next = () => {
    const current = group.getCurrentValue();
    navigate(current === length - 1 && cyclic ? 0 : current + 1, 1);
  };
  useImperativeHandle(ref, () => ({
    open: group.open,
    close: () => {
      if (preview.current) preview.current.close();
      else group.close();
    },
    to: (n) => navigate(n),
    prev,
    next,
    reset: () => preview.current?.reset(),
    zoomTo: (n) => preview.current?.zoomTo(n),
    zoomIn: () => preview.current?.zoomIn(),
    zoomOut: () => preview.current?.zoomOut(),
    rotateLeft: () => preview.current?.rotateLeft(),
    rotateRight: () => preview.current?.rotateRight(),
    toggleFullscreen: () => preview.current?.toggleFullscreen(),
  }));
  function slideTrack({
    scale,
    rotate,
    translateX,
    translateY,
    moving,
    previewedImgProps,
  }: ImagePreviewImageSlotProps) {
    const resolvedList = urls.map((_, idx) => effectiveUrlAt(idx));
    const slides = cyclic
      ? [...resolvedList, ...resolvedList, ...resolvedList]
      : resolvedList;
    return (
      <div
        ref={setTrack}
        data-image-preview-track=""
        className={[
          base + "__track",
          moving && scale <= 1 && base + "__track-moving",
          visual.instant && base + "__track-instant",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          transform: `translate3d(calc(${(rtl ? 1 : -1) * visual.index * 100}% + ${scale <= 1 ? translateX : 0}px), 0, 0)`,
        }}
        onTransitionEnd={transitionEnd}
      >
        {slides.map((url, i) => {
          const logicalIndex = length > 0 ? i % length : i;
          return (
          <div
            key={i + "-" + url}
            className={base + "__slide"}
            data-image-preview-slide=""
          >
            <img
              {...previewedImgProps}
              data-image-preview-image=""
              src={url || undefined}
              alt={previewedImgProps?.alt ?? url}
              draggable={false}
              className={[
                previewedImgProps?.className,
                base + "__image",
                previewProps.imagePreventDefault && base + "--prevent",
              ]
                .filter(Boolean)
                .join(" ")}
              style={{
                ...previewedImgProps?.style,
                transform: `translate(${i === visual.index && scale > 1 ? translateX : 0}px, ${i === visual.index && scale > 1 ? translateY : 0}px) rotate(${rotate}deg) scale(${scale})`,
              }}
              onError={(e) => {
                previewedImgProps?.onError?.(e);
                handleSlideError(logicalIndex, url || undefined);
              }}
              onClick={(e) => {
                previewedImgProps?.onClick?.(e);
                e.stopPropagation();
              }}
              onDragStart={(e) => {
                previewedImgProps?.onDragStart?.(e);
                e.preventDefault();
              }}
              onContextMenu={(e) => {
                previewedImgProps?.onContextMenu?.(e);
                if (previewProps.imagePreventDefault) e.preventDefault();
              }}
            />
          </div>
          );
        })}
      </div>
    );
  }
  const bridgedResolveUrl =
    activeEntry?.resolveUrl || resolveUrl
      ? ({
          src: currentSrc,
          action,
        }: ImagePreviewResolveUrlContext) =>
          activeEntry?.resolveUrl
            ? activeEntry.resolveUrl({
                src: currentSrc,
                action,
              })
            : resolveUrl!({
                src: currentSrc,
                index,
                action,
              })
      : undefined;
  const bridgedBeforeDownload =
    activeEntry?.beforeDownload || beforeDownload
      ? ({ url }: { url: string | undefined }) =>
          activeEntry?.beforeDownload
            ? activeEntry.beforeDownload({ url })
            : beforeDownload!({ url, index })
      : undefined;
  const bridgedOnDownload =
    activeEntry?.onDownload || onDownload
      ? ({ url }: { url: string | undefined }) => {
          activeEntry?.onDownload?.({ url });
          onDownload?.({ url, index });
        }
      : undefined;
  return (
    <ImageGroupContext.Provider value={group.context}>
      {children}
      {length > 0 && (
        <ImagePreview
          {...previewProps}
          open={isOpen}
          src={currentEffectiveUrl}
          ref={preview}
          onOpenChange={(v) => (v ? group.open(index) : group.close())}
          onPrev={prev}
          onNext={next}
          onLongPress={() => onLongPress?.(index)}
          image={slideTrack}
          resolveUrl={bridgedResolveUrl}
          beforeDownload={bridgedBeforeDownload}
          onDownload={bridgedOnDownload}
          actions={actions?.({ url: currentEffectiveUrl, index })}
          extra={extra?.({ url: currentEffectiveUrl, index })}
          overlay={
            <>
              {length > 1 && (
                <>
                  <button
                    type="button"
                    className={base + "__arrow-left"}
                    data-image-preview-arrow-left=""
                    data-image-preview-interactive=""
                    disabled={!loop && index === 0}
                    aria-label={t("imagePreview.prev")}
                    onClick={prev}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className={base + "__arrow-right"}
                    data-image-preview-arrow-right=""
                    data-image-preview-interactive=""
                    disabled={!loop && index === length - 1}
                    aria-label={t("imagePreview.next")}
                    onClick={next}
                  >
                    ›
                  </button>
                </>
              )}
              {indicator
                ? indicator({ index, length })
                : length > 1 && (
                    <div className={base + "__indicator"} dir="ltr">
                      {index + 1} / {length}
                    </div>
                  )}
            </>
          }
        />
      )}
    </ImageGroupContext.Provider>
  );
});

export const ImagePreviewGroup = withPropsDefaults<
  ImagePreviewGroupProps,
  ImagePreviewGroupInstance
>(ImagePreviewGroupBase, imagePreviewGroupProps);
