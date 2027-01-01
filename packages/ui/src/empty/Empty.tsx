"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { emptyProps } from "./props";
import { forwardRef, type HTMLAttributes, type ReactNode, createContext, useContext } from "react";
import { componentSizes, type ComponentSize } from "../_utils/constant";
import { useI18n } from "../locale/runtime";
import { emptyDefault } from "../locale/defaults/empty";
import { useConfig } from "../config-provider/context";
const RenderingConfiguredEmpty = createContext(false);

export type EmptyImageSize = ComponentSize | number | string;
export type EmptyInstance = HTMLDivElement;
export interface EmptyProps extends HTMLAttributes<HTMLDivElement> {
  description?: string;
  imageUrl?: string;
  alt?: string;
  imageSize?: EmptyImageSize;
  showIcon?: boolean;
  showDescription?: boolean;
  image?: ReactNode;
  extra?: ReactNode;
}
const EmptyControl = forwardRef<EmptyInstance, EmptyProps>(function Empty({
  description, imageUrl, alt = "", imageSize = "md", showIcon = true, showDescription = true,
  image, extra, children, className, style, ...attrs
}, ref) {
  const { t } = useI18n(emptyDefault);
  const config = useConfig();
  const nested = useContext(RenderingConfiguredEmpty);
  const custom = children != null || image != null || extra != null || imageUrl || description;
  const configured = !nested && !custom ? config.renderEmpty?.({ component: "empty" }) : null;
  if (configured != null) {
    return <RenderingConfiguredEmpty.Provider value={true}>
      <div {...attrs} ref={ref} className={className} style={{ display: "contents", ...style }}>{configured}</div>
    </RenderingConfiguredEmpty.Provider>;
  }
  const prefix = config.prefixCls ?? "c";
  const base = prefix + "-empty";
  const namedSize = componentSizes.includes(imageSize as ComponentSize);
  const length = typeof imageSize === "number" ? imageSize + "px" : imageSize;
  return <div {...attrs} ref={ref} className={[base, className].filter(Boolean).join(" ")} style={style}>
    {showIcon && <div className={namedSize ? base + "__image " + base + "__image--" + imageSize : base + "__image"}
      style={namedSize ? undefined : { width: length, height: length, fontSize: length }}>
      {image ?? (imageUrl ? <img src={imageUrl} alt={alt} /> :
        <svg className={`${prefix}-icon ${prefix}-icon-empty`} width="1em" height="1em"
          aria-hidden="true" focusable="false" role="img" viewBox="0 0 48 48" fill="none" stroke="currentColor"
          strokeWidth="4" strokeLinecap="butt" strokeLinejoin="miter">
          <path d="M24 5v6m7 1 4-4m-18 4-4-4m28.5 22H28s-1 3-4 3-4-3-4-3H6.5M40 41H8a2 2 0 0 1-2-2v-8.46a2 2 0 0 1 .272-1.007l6.15-10.54A2 2 0 0 1 14.148 18H33.85a2 2 0 0 1 1.728.992l6.149 10.541A2 2 0 0 1 42 30.541V39a2 2 0 0 1-2 2Z" />
        </svg>)}
    </div>}
    {showDescription && <div className={base + "__description"}>{children ?? (description || t("empty.description"))}</div>}
    {extra != null && <div className={base + "__extra"}>{extra}</div>}
  </div>;
});
export const Empty = withPropsDefaults<EmptyProps, EmptyInstance>(EmptyControl, emptyProps);
