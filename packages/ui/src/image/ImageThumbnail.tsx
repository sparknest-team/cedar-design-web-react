"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  forwardRef,
  useCallback,
  useContext,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ImgHTMLAttributes,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import { ImageGroupContext } from "./group-state";
import type {
  ImageBeforeDownload,
  ImageDownloadContext,
} from "./ImagePreview";
import { useRippleRef } from "../ripple";
import { useI18n } from "../locale/runtime";
import { imageDefault } from "../locale/defaults/image";
import { DefaultLoader, ErrorIcon } from "./thumbnail-platform";

export type ImageFit = "fill" | "contain" | "cover" | "none" | "scale-down";
export type ImageUrlAction = "thumbnail" | "preview" | "download";
export interface ImageResolveUrlContext {
  src?: string;
  action: ImageUrlAction;
}
export type ImageResolveUrl = (
  context: ImageResolveUrlContext,
) => string | undefined | Promise<string | undefined>;
export interface ImageSlots {
  extra?: ReactNode;
  placeholder?: ReactNode;
  loader?: ReactNode;
  error?: ReactNode;
  errorIcon?: ReactNode;
  previewActions?: ReactNode;
}
export interface ImageInstance {
  showPreview: () => void;
}
export interface ThumbnailProps
  extends
    Omit<ImgHTMLAttributes<HTMLImageElement>, "children" | "placeholder">,
    Omit<ImageSlots, "previewActions"> {
  previewSrc?: string;
  fallbackSrc?: string;
  objectFit?: ImageFit;
  objectPosition?: string;
  radius?: string | number;
  description?: string;
  loadDescription?: string;
  hideFooter?: boolean | "never";
  footerPosition?: "inner" | "outer";
  footerClass?: string;
  lazy?: boolean;
  imgProps?: ImgHTMLAttributes<HTMLImageElement>;
  showLoader?: boolean;
  ripple?: boolean;
  block?: boolean;
  previewDisabled?: boolean;
  resolveUrl?: ImageResolveUrl;
  beforeDownload?: ImageBeforeDownload;
  onDownload?: (context: ImageDownloadContext) => void;
  previewContent?: ReactNode;
  renderPreview?: (state: {
    resolvedThumbSrc: string | undefined;
    isError: boolean;
  }) => ReactNode;
  onPreviewRequest?: () => void;
}
const base = "c-image";
function size(value: number | string | undefined) {
  if (
    typeof value === "number" ||
    (typeof value === "string" && /^-?(?:\d+|\d*\.\d+)$/.test(value.trim()))
  )
    return value + "px";
  return value;
}
function ImageFooter({
  title,
  description,
  extra,
  footerClass,
}: Pick<ThumbnailProps, "title" | "description" | "extra" | "footerClass">) {
  return (
    <div className={[base + "__footer", footerClass].filter(Boolean).join(" ")}>
      {(title || description) && (
        <div className={base + "__footer-caption"}>
          {title && (
            <div className={base + "__footer-caption-title"} title={title}>
              {title}
            </div>
          )}
          {description && (
            <div
              className={base + "__footer-caption-description"}
              title={description}
            >
              {description}
            </div>
          )}
        </div>
      )}
      {extra != null && <div className={base + "__footer-extra"}>{extra}</div>}
    </div>
  );
}
export const ImageThumbnail = forwardRef<ImageInstance, ThumbnailProps>(
  function ImageThumbnail(
    {
      src,
      previewSrc,
      fallbackSrc,
      width,
      height,
      objectFit = "fill",
      objectPosition = "50% 50%",
      radius = 0,
      alt,
      title,
      description,
      loadDescription,
      hideFooter = false,
      footerPosition = "inner",
      footerClass,
      lazy = false,
      imgProps,
      showLoader = false,
      ripple = false,
      block = true,
      previewDisabled = false,
      resolveUrl,
      beforeDownload,
      onDownload,
      previewContent,
      renderPreview,
      onPreviewRequest,
      extra,
      placeholder,
      loader,
      error,
      errorIcon,
      className,
      style,
      onLoad,
      onError,
      onClick,
      ...attrs
    },
    ref,
  ) {
    const [status, setStatus] = useState<"loading" | "loaded" | "error">(
      "loading",
    );
    const [fallback, setFallback] = useState(false);
    const [resolvedThumbSrc, setResolvedThumbSrc] = useState<string>();
    const retriedTokenRef = useRef<object | null>(null);
    const resolveGenRef = useRef(0);
    const [request, setRequest] = useState(() => ({
      src,
      fallbackSrc,
      lazy,
      resolveUrl,
      token: {},
    }));
    if (
      request.src !== src ||
      request.fallbackSrc !== fallbackSrc ||
      request.lazy !== lazy ||
      request.resolveUrl !== resolveUrl
    ) {
      const primaryChanged =
        request.src !== src ||
        request.fallbackSrc !== fallbackSrc ||
        request.lazy !== lazy;
      setRequest({ src, fallbackSrc, lazy, resolveUrl, token: {} });
      if (
        primaryChanged ||
        !src ||
        status === "error" ||
        resolvedThumbSrc !== undefined
      ) {
        setResolvedThumbSrc(undefined);
        setFallback(false);
        setStatus("loading");
      }
    }
    const displaySrc = fallback ? fallbackSrc : (resolvedThumbSrc ?? src);
    const image = useRef<HTMLImageElement>(null);
    const rippleRef = useRippleRef<HTMLDivElement>({ disabled: !ripple });
    const host = useRef<HTMLDivElement>(null),
      id = useId();
    const rootRef = useCallback(
      (node: HTMLDivElement | null) => {
        host.current = node;
        rippleRef(node);
      },
      [rippleRef],
    );
    const handlersRef = useRef({
      resolveUrl,
      beforeDownload,
      onDownload,
      onError,
      imgOnError: imgProps?.onError,
    });
    useLayoutEffect(() => {
      handlersRef.current = {
        resolveUrl,
        beforeDownload,
        onDownload,
        onError,
        imgOnError: imgProps?.onError,
      };
    });
    const emitSyntheticError = useCallback(() => {
      const el = image.current;
      if (!el) return;
      const nativeEvent = new Event("error");
      const synthetic = {
        nativeEvent,
        currentTarget: el,
        target: el,
        type: "error",
        bubbles: false,
        cancelable: false,
        defaultPrevented: false,
        eventPhase: 2,
        isTrusted: false,
        preventDefault() {},
        isDefaultPrevented: () => false,
        stopPropagation() {},
        isPropagationStopped: () => false,
        persist() {},
        timeStamp: Date.now(),
      } as unknown as SyntheticEvent<HTMLImageElement, Event>;
      handlersRef.current.imgOnError?.(synthetic);
      handlersRef.current.onError?.(synthetic);
    }, []);
    useLayoutEffect(() => {
      if (src || !resolveUrl) return;
      let cancelled = false;
      const gen = ++resolveGenRef.current;
      let observer: IntersectionObserver | undefined;
      const isActive = () => !cancelled && resolveGenRef.current === gen;
      const failOrFallback = () => {
        if (fallbackSrc) {
          setFallback(true);
          setStatus("loading");
        } else {
          setStatus("error");
          emitSyntheticError();
        }
      };
      const startResolve = () => {
        let result: string | undefined | Promise<string | undefined>;
        try {
          result = resolveUrl({
            src: undefined,
            action: "thumbnail",
          });
        } catch {
          if (isActive()) failOrFallback();
          return;
        }
        if (
          result &&
          typeof (result as PromiseLike<string | undefined>).then === "function"
        ) {
          Promise.resolve(result).then(
            (next) => {
              if (!isActive()) return;
              if (next) setResolvedThumbSrc(next);
              else failOrFallback();
            },
            () => {
              if (!isActive()) return;
              failOrFallback();
            },
          );
        } else if (result) {
          setResolvedThumbSrc(result as string);
        } else {
          failOrFallback();
        }
      };
      const el = host.current;
      const IO =
        el?.ownerDocument.defaultView?.IntersectionObserver ??
        (typeof IntersectionObserver !== "undefined"
          ? IntersectionObserver
          : undefined);
      if (lazy && IO && el) {
        observer = new IO((entries) => {
          if (
            entries.some(
              (entry) => entry.isIntersecting || entry.intersectionRatio > 0,
            )
          ) {
            observer?.disconnect();
            observer = undefined;
            if (isActive()) startResolve();
          }
        });
        observer.observe(el);
      } else {
        startResolve();
      }
      return () => {
        cancelled = true;
        observer?.disconnect();
      };
    }, [src, fallbackSrc, lazy, resolveUrl, emitSyntheticError]);
    useLayoutEffect(() => {
      const gen = resolveGenRef;
      return () => {
        gen.current++;
      };
    }, []);
    const group = useContext(ImageGroupContext),
      register = group?.register;
    const url = previewSrc || resolvedThumbSrc || src || "";
    const hasPreviewSource = Boolean(
      previewSrc || resolvedThumbSrc || src || resolveUrl,
    );
    useLayoutEffect(() => {
      if (register && !previewDisabled && host.current && hasPreviewSource) {
        return register({
          id,
          url,
          element: host.current,
          get resolveUrl() {
            return handlersRef.current.resolveUrl;
          },
          get beforeDownload() {
            return handlersRef.current.beforeDownload;
          },
          get onDownload() {
            return handlersRef.current.onDownload;
          },
        });
      }
    }, [register, id, url, previewDisabled, hasPreviewSource]);
    const requestPreview = useCallback(() => {
      if (group) group.preview(id);
      else onPreviewRequest?.();
    }, [group, id, onPreviewRequest]);
    const held = useRef(false);
    const canPreview =
      !previewDisabled &&
      hasPreviewSource &&
      status !== "error" &&
      Boolean(group || onPreviewRequest) &&
      !group?.dataMode;
    useLayoutEffect(() => {
      held.current = false;
    }, [canPreview, src]);
    useLayoutEffect(() => {
      if (image.current?.complete && image.current.naturalWidth > 0)
        setStatus("loaded");
    }, [request, displaySrc]);
    useImperativeHandle(
      ref,
      () => ({
        showPreview() {
          if (canPreview) requestPreview?.();
        },
      }),
      [canPreview, requestPreview],
    );
    const merged = { ...attrs, ...imgProps };
    const resolvedAlt =
      alt ?? imgProps?.alt ?? description ?? loadDescription ?? "";
    const { t } = useI18n(imageDefault);
    const previewLabel = t("image.preview");
    const accessibleName =
      merged["aria-label"] ??
      (canPreview && !merged["aria-labelledby"]
        ? resolvedAlt
          ? previewLabel + ": " + resolvedAlt
          : previewLabel
        : undefined);
    const footer =
      (title || description || extra != null) &&
      (hideFooter === "never" || (!hideFooter && status === "loaded")) ? (
        <ImageFooter {...{ title, description, extra, footerClass }} />
      ) : null;
    return (
      <div
        ref={rootRef}
        className={[
          base,
          !block && base + "--inline",
          status === "loading" && base + "--loading",
          status === "error" && base + "--loading-error",
          footer && base + "--with-footer-" + footerPosition,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          width: size(width),
          height: size(height),
          borderRadius: size(radius),
          ...style,
        }}
      >
        <div className={base + "__content"}>
          <img
            {...merged}
            ref={image}
            key={JSON.stringify([
              src,
              resolvedThumbSrc,
              fallbackSrc,
              lazy,
              fallback,
            ])}
            className={[base + "__image", imgProps?.className]
              .filter(Boolean)
              .join(" ")}
            style={{ ...imgProps?.style, objectFit, objectPosition }}
            role={canPreview ? "button" : merged.role}
            tabIndex={canPreview ? (merged.tabIndex ?? 0) : merged.tabIndex}
            aria-label={accessibleName}
            src={displaySrc || undefined}
            loading={lazy ? "lazy" : merged.loading}
            alt={resolvedAlt}
            title={title}
            onLoad={(e) => {
              setStatus("loaded");
              imgProps?.onLoad?.(e);
              onLoad?.(e);
            }}
            onError={(e) => {
              const currentSrc = displaySrc;
              if (
                !fallback &&
                resolveUrl &&
                retriedTokenRef.current !== request.token
              ) {
                retriedTokenRef.current = request.token;
                setStatus("loading");
                const gen = ++resolveGenRef.current;
                const failThrough = () => {
                  if (fallbackSrc && fallbackSrc !== currentSrc) {
                    setFallback(true);
                    setStatus("loading");
                  } else {
                    setStatus("error");
                  }
                  handlersRef.current.imgOnError?.(e);
                  handlersRef.current.onError?.(e);
                };
                let result: string | undefined | Promise<string | undefined>;
                try {
                  result = resolveUrl({
                    src: currentSrc,
                    action: "thumbnail",
                  });
                } catch {
                  failThrough();
                  return;
                }
                if (
                  result &&
                  typeof (result as PromiseLike<string | undefined>).then ===
                    "function"
                ) {
                  Promise.resolve(result).then(
                    (next) => {
                      if (resolveGenRef.current !== gen) return;
                      if (next && next !== currentSrc) {
                        setResolvedThumbSrc(next);
                      } else {
                        failThrough();
                      }
                    },
                    () => {
                      if (resolveGenRef.current !== gen) return;
                      failThrough();
                    },
                  );
                } else {
                  const next = result as string | undefined;
                  if (next && next !== currentSrc) {
                    setResolvedThumbSrc(next);
                  } else {
                    failThrough();
                  }
                }
                return;
              }
              if (!fallback && fallbackSrc && fallbackSrc !== currentSrc) {
                setFallback(true);
                setStatus("loading");
              } else setStatus("error");
              imgProps?.onError?.(e);
              onError?.(e);
            }}
            onClick={(e) => {
              imgProps?.onClick?.(e);
              onClick?.(e);
              if (canPreview && !e.defaultPrevented) requestPreview?.();
            }}
            onKeyDown={(e) => {
              merged.onKeyDown?.(e);
              if (e.nativeEvent.isComposing || e.keyCode === 229) {
                held.current = false;
                return;
              }
              if (
                !canPreview ||
                e.defaultPrevented ||
                e.altKey ||
                e.ctrlKey ||
                e.metaKey
              )
                return;
              if (e.key === "Enter" && !e.repeat) {
                e.preventDefault();
                e.currentTarget.click();
              } else if (e.key === " ") {
                e.preventDefault();
                if (!e.repeat) held.current = true;
              }
            }}
            onKeyUp={(e) => {
              merged.onKeyUp?.(e);
              if (e.key !== " " || !held.current) return;
              held.current = false;
              if (
                e.defaultPrevented ||
                e.nativeEvent.isComposing ||
                e.keyCode === 229
              )
                return;
              e.preventDefault();
              const image = e.currentTarget;
              const root = image.getRootNode() as Document | ShadowRoot;
              if (canPreview && root.activeElement === image) image.click();
            }}
            onBlur={(e) => {
              held.current = false;
              merged.onBlur?.(e);
            }}
          />
          {status !== "loaded" && (
            <div className={base + "__overlay"}>
              {status === "error"
                ? (error ?? (
                    <div className={base + "__error"}>
                      <div className={base + "__error-icon"}>
                        {errorIcon ?? <ErrorIcon />}
                      </div>
                      {(alt || description) && (
                        <div className={base + "__error-alt"}>
                          {alt || description}
                        </div>
                      )}
                    </div>
                  ))
                : (placeholder ??
                  loader ??
                  (showLoader ? <DefaultLoader /> : null))}
            </div>
          )}
          {footerPosition === "inner" && footer}
        </div>
        {footerPosition === "outer" && footer}
        {renderPreview
          ? renderPreview({
              resolvedThumbSrc,
              isError: status === "error",
            })
          : previewContent}
      </div>
    );
  },
);
