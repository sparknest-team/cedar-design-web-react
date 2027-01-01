"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useCallback, useContext, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { hasContent } from "../trigger/has-content";
import { AvatarGroupContext } from "./context";
import { ImageErrorIcon, ImageLoadingIcon } from "./icons";

import { withPropsDefaults } from "../_utils/with-props-defaults";
import { avatarProps, type AvatarShape, type AvatarObjectFit, type AvatarTriggerType } from "./props";

export type AvatarInstance = HTMLDivElement;
export interface AvatarResolveUrlContext {
  src?: string;
}
export type AvatarResolveUrl = (
  context: AvatarResolveUrlContext,
) => string | undefined | Promise<string | undefined>;
export interface AvatarProps extends Omit<HTMLAttributes<HTMLDivElement>, "onLoad" | "onError"> {
  shape?: AvatarShape;
  size?: string | number;
  imageUrl?: string;
  resolveUrl?: AvatarResolveUrl;
  alt?: string;
  autoFixFontSize?: boolean;
  triggerType?: AvatarTriggerType;
  triggerAriaLabel?: string;
  triggerIconStyle?: CSSProperties;
  triggerIcon?: ReactNode;
  objectFit?: AvatarObjectFit;
  bordered?: boolean;
  borderColor?: string;
  loading?: string;
  error?: string;
  errorContent?: ReactNode;
  lazy?: boolean;
  hoverable?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}

const controls = 'button,a[href],input,select,textarea,[contenteditable]:not([contenteditable=false]),[role=button],[role=link],[role=switch],[role=checkbox],[tabindex]:not([tabindex="-1"])';

function AvatarImage({imageUrl, resolveUrl, alt = "", loading, error, lazy, objectFit = "cover", children, errorContent, onLoad, onError}: AvatarProps) {
  const [phase, setPhase] = useState<"loading" | "loaded" | "error">("loading");
  const [resolvedSrc, setResolvedSrc] = useState<string>();
  const retriedTokenRef = useRef<object | null>(null);
  const reportedLoadTokenRef = useRef<object | null>(null);
  const resolveGenRef = useRef(0);
  const image = useRef<HTMLImageElement>(null);
  const placeholderRef = useRef<HTMLElement>(null);
  const onErrorRef = useRef(onError);
  const [cycle, setCycle] = useState(() => ({ lazy, resolveUrl, token: {} }));
  if (cycle.lazy !== lazy || cycle.resolveUrl !== resolveUrl) {
    const lazyChanged = cycle.lazy !== lazy;
    const resetLoad = lazyChanged || !imageUrl || phase === "error" || resolvedSrc !== undefined;
    setCycle({ lazy, resolveUrl, token: resetLoad ? {} : cycle.token });
    if (resetLoad) {
      setResolvedSrc(undefined);
      setPhase("loading");
    }
  }
  const activeToken = cycle.token;
  const activeSrc = resolvedSrc ?? imageUrl;
  useLayoutEffect(() => {
    onErrorRef.current = onError;
  });
  const finishLoad = useCallback(() => {
    if (reportedLoadTokenRef.current === activeToken) return;
    reportedLoadTokenRef.current = activeToken;
    setPhase("loaded");
    onLoad?.();
  }, [onLoad, activeToken]);
  useLayoutEffect(() => {
    if (imageUrl || !resolveUrl) return;
    let cancelled = false;
    const gen = ++resolveGenRef.current;
    let observer: IntersectionObserver | undefined;
    const isActive = () => !cancelled && resolveGenRef.current === gen;
    const fail = () => {
      setPhase("error");
      onErrorRef.current?.();
    };
    const startResolve = () => {
      let result: string | undefined | Promise<string | undefined>;
      try {
        result = resolveUrl({ src: undefined });
      } catch {
        if (isActive()) fail();
        return;
      }
      if (result && typeof (result as PromiseLike<string | undefined>).then === "function") {
        Promise.resolve(result).then(
          next => {
            if (!isActive()) return;
            if (next) setResolvedSrc(next);
            else fail();
          },
          () => {
            if (!isActive()) return;
            fail();
          },
        );
      } else if (result) {
        setResolvedSrc(result as string);
      } else {
        fail();
      }
    };
    const anchor = placeholderRef.current ?? image.current;
    const el = anchor?.closest(".c-avatar") ?? anchor;
    const IO = el?.ownerDocument.defaultView?.IntersectionObserver ??
      (typeof IntersectionObserver !== "undefined" ? IntersectionObserver : undefined);
    if (lazy && IO && el) {
      observer = new IO(entries => {
        if (entries.some(entry => entry.isIntersecting || entry.intersectionRatio > 0)) {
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
  }, [imageUrl, resolveUrl, lazy]);
  useLayoutEffect(() => {
    const gen = resolveGenRef;
    return () => { gen.current++; };
  }, []);
  useLayoutEffect(() => {
    // A server-rendered image can finish before React attaches its load handler.
    const element = image.current;
    if (element?.complete && element.naturalWidth > 0) finishLoad();
  }, [finishLoad, activeSrc]);
  if (phase === "error" && hasContent(errorContent)) return errorContent;
  if (phase === "error") return error
    ? <img src={error} alt={alt} role="img" style={{objectFit}} />
    : <span className="c-avatar__image-icon" role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}><ImageErrorIcon /></span>;
  return <>
    {activeSrc && <img ref={image} key={activeSrc} src={activeSrc} role="img" alt={alt} loading={lazy ? "lazy" : undefined}
      aria-hidden={phase === "loading" && loading ? true : undefined}
      style={{objectFit, display:phase !== "loaded" && !lazy ? "none" : undefined}}
      onLoad={finishLoad}
      onError={() => {
        if (resolveUrl && retriedTokenRef.current !== activeToken) {
          retriedTokenRef.current = activeToken;
          setPhase("loading");
          const failedSrc = activeSrc;
          const gen = ++resolveGenRef.current;
          const fail = () => {
            setPhase("error");
            onErrorRef.current?.();
          };
          let result: string | undefined | Promise<string | undefined>;
          try {
            result = resolveUrl({ src: failedSrc });
          } catch {
            fail();
            return;
          }
          if (result && typeof (result as PromiseLike<string | undefined>).then === "function") {
            Promise.resolve(result).then(
              next => {
                if (resolveGenRef.current !== gen) return;
                if (next && next !== failedSrc) {
                  reportedLoadTokenRef.current = null;
                  setResolvedSrc(next);
                } else {
                  fail();
                }
              },
              () => {
                if (resolveGenRef.current !== gen) return;
                fail();
              },
            );
          } else {
            const next = result as string | undefined;
            if (next && next !== failedSrc) {
              reportedLoadTokenRef.current = null;
              setResolvedSrc(next);
            } else {
              fail();
            }
          }
          return;
        }
        setPhase("error");
        onError?.();
      }} />}
    {phase === "loading" && (loading ? <img ref={el => { placeholderRef.current = el; }} src={loading} role="img" alt={alt} style={{objectFit}} />
      : <span ref={el => { placeholderRef.current = el; }} className="c-avatar__image-icon">{hasContent(children) ? children : <ImageLoadingIcon />}</span>)}
  </>;
}
const AvatarControl = forwardRef<AvatarInstance, AvatarProps>(function Avatar({
  shape: ownShape, size: ownSize, autoFixFontSize: ownFit, imageUrl, resolveUrl, alt, lazy, loading, error, errorContent,
  objectFit, onLoad, onError, bordered, borderColor, color, hoverable, triggerType = "button", triggerIcon,
  triggerIconStyle, triggerAriaLabel, children, className, style, onClick, onKeyDown, ...attrs
}, ref) {
  const group = useContext(AvatarGroupContext);
  const shape = group?.shape ?? ownShape ?? "circle";
  const size = group?.size ?? ownSize;
  const autoFixFontSize = group?.autoFixFontSize ?? ownFit ?? true;
  const content = useRef<HTMLSpanElement>(null);
  const trigger = useRef<HTMLSpanElement>(null);
  const [hasControl, setHasControl] = useState(true);
  const [isImage, setIsImage] = useState(false);
  const [scale, setScale] = useState(1);
  const hasTrigger = triggerIcon != null && triggerIcon !== false;
  const hasImageSource = Boolean(imageUrl || resolveUrl);
  useLayoutEffect(() => {
    const el = content.current;
    const root = el?.parentElement;
    const view = el?.ownerDocument.defaultView;
    if (!el || !root || !view) return;
    const measure = () => {
      const image = hasImageSource || ["IMG","PICTURE"].includes(el.firstElementChild?.tagName ?? "");
      setIsImage(image);
      const width = root.offsetWidth, text = el.scrollWidth;
      setScale(autoFixFontSize && !image && width > 0 && text > width ? width / (text + 8) : 1);
    };
    measure();
    const mutations = new view.MutationObserver(measure);
    mutations.observe(el, {childList:true, subtree:true, characterData:true});
    const resize = view.ResizeObserver && new view.ResizeObserver(measure);
    resize?.observe(root);
    resize?.observe(el);
    view.addEventListener("resize", measure);
    return () => { mutations.disconnect(); resize?.disconnect(); view.removeEventListener("resize", measure); };
  }, [autoFixFontSize, hasImageSource, size]);
  useLayoutEffect(() => {
    const el = trigger.current;
    const view = el?.ownerDocument.defaultView;
    if (!el || !view) return;
    const inspect = () => setHasControl(!!el.querySelector(controls));
    inspect();
    const observer = new view.MutationObserver(inspect);
    observer.observe(el, {childList:true, subtree:true, attributes:true, attributeFilter:["role","tabindex","href","contenteditable"]});
    return () => observer.disconnect();
  }, [hasTrigger]);
  const role = attrs.role ?? (hasTrigger && !hasControl ? "button" : undefined);
  const numeric = typeof size === "number" || (typeof size === "string" && /^-?\d+(\.\d+)?$/.test(size));
  const length = numeric ? Number.isFinite(Number(size)) && Number(size) >= 0 ? Number(size) : undefined : size;
  const photo = hasImageSource || isImage;
  return <div {...attrs} ref={ref} role={role} tabIndex={attrs.tabIndex ?? (hasTrigger && !hasControl ? 0 : undefined)}
    aria-label={attrs["aria-label"] ?? triggerAriaLabel}
    className={["c-avatar", "c-avatar--" + shape, bordered && "c-avatar--bordered", hoverable && "c-avatar--hoverable",
      hasTrigger && "c-avatar--with-trigger", className].filter(Boolean).join(" ")}
    style={{width:length, height:length, fontSize:typeof length === "number" ? length / 2 : undefined, backgroundColor:color, borderColor, ...style}}
    onClick={onClick && (event => {
      if (event.nativeEvent.composedPath().includes(event.currentTarget)) onClick(event);
    })}
    onKeyDown={event => {
      if (!event.nativeEvent.composedPath().includes(event.currentTarget)) return;
      onKeyDown?.(event);
      if (!event.defaultPrevented && event.target === event.currentTarget && role === "button" && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        event.currentTarget.click();
      }
    }}>
    <span ref={content} className={photo ? "c-avatar__image" : "c-avatar__text"} style={{transform: !photo && scale !== 1 ? `scale(${scale})` : undefined}}>
      {hasImageSource ? <AvatarImage key={imageUrl ?? "__resolved__"} {...{imageUrl, resolveUrl, alt, lazy, loading, error, errorContent, objectFit, onLoad, onError}}>{children}</AvatarImage> : children}
    </span>
    {hasTrigger && <span ref={trigger} className={"c-avatar__trigger-icon-" + triggerType} style={{...triggerIconStyle, color: triggerIconStyle?.color || (triggerType === "button" ? color : undefined)}}>{triggerIcon}</span>}
  </div>;
});
export const Avatar = withPropsDefaults<AvatarProps, AvatarInstance>(AvatarControl, avatarProps);
