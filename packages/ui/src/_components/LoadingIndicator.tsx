"use client";
import { useConfig } from "../config-provider/context";
import { loadingDefaults } from "../loading/Loading";
import { LoadingGraphic } from "../loading/LoadingGraphic";
import type { LoadingProps } from "../loading/props";

type IndicatorProps = Pick<LoadingProps, "type" | "color" | "icon"> & { size: number };

export function LoadingIndicator({size, type, color, icon}: IndicatorProps) {
  const defaults = loadingDefaults.current;
  const { radius, hideIcon, tip } = defaults;
  const graphicColor = color ?? defaults.color;
  const config = useConfig();
  const base = (config.prefixCls ?? "c") + "-loading";
  const custom = icon ?? config.loading;
  const hasTip = tip != null && tip !== false && tip !== "";
  return <span className={base} aria-hidden="true">
    {(!hideIcon || hasTip) && <span className={base + "__body"}>
      {!hideIcon && (custom != null
        ? <span className={base + "__indicator"} style={{fontSize: size, color: graphicColor}}>{custom}</span>
        : <LoadingGraphic base={base} type={type ?? defaults.type} size={size} color={graphicColor} radius={radius} />)}
      {hasTip && <span className={base + "__tip " + base + "__tip--numeric"} style={{color: graphicColor}}>{tip}</span>}
    </span>}
  </span>;
}
