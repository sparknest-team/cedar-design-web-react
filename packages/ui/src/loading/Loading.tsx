"use client";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { loadingProps } from "./props";
import { forwardRef } from "react";
import { useI18n } from "../locale/runtime";
import { loadingDefault } from "../locale/defaults/loading";
import { useConfig } from "../config-provider/context";
import { LoadingGraphic } from "./LoadingGraphic";
import type { LoadingInstance, LoadingProps } from "./props";

export const loadingDefaults = { current: {} as Partial<LoadingProps> };

const LoadingControl = forwardRef<LoadingInstance, LoadingProps>(function Loading({
  type = "circle", size = "md", radius, loading = false, tip, hideIcon, icon, color,
  children, className, ...attrs
}, ref) {
  const { t } = useI18n(loadingDefault);
  const config = useConfig();
  const base = (config.prefixCls ?? "c") + "-loading";
  const custom = icon ?? config.loading;
  const wrapped = children != null;
  const hasTip = tip != null && tip !== "" && tip !== false;
  const active = wrapped && loading;
  return <div {...attrs} ref={ref} className={[base, className].filter(Boolean).join(" ")}
    role={attrs.role ?? (wrapped ? undefined : "status")}
    aria-live={attrs["aria-live"] ?? (wrapped ? undefined : "polite")}
    aria-atomic={attrs["aria-atomic"] ?? (wrapped ? undefined : true)}
    aria-busy={active || attrs["aria-busy"]}>
    {!wrapped && !hasTip && <span className={base + "__sr-only"}>{t("loading.text")}</span>}
    {wrapped && <div className={base + "__content" + (active ? " " + base + "__content--active" : "")}>
      {children}{active && <div className={base + "__content-overlay"} />}
    </div>}
    {(!wrapped || active) && (!hideIcon || hasTip) && <div className={base + "__body" + (wrapped ? " " + base + "__inside" : "")}>
      {!hideIcon && (custom != null ? <div className={base + "__indicator"} aria-hidden="true"
        style={{color, fontSize:typeof size === "number" ? size : undefined}}>{custom}</div> :
        <LoadingGraphic base={base} type={type} size={size} radius={radius} color={color} />)}
      {hasTip && <div className={base + "__tip " + base + "__tip--" + (typeof size === "number" ? "numeric" : size)} style={{color}}>{tip}</div>}
    </div>}
  </div>;
});
export const Loading = withPropsDefaults<LoadingProps, LoadingInstance>(LoadingControl, loadingProps, loadingDefaults);
