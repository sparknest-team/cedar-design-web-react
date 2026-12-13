import { useConfig } from "../config-provider/context";
import { useContext, type CSSProperties } from "react";
import { createNamespace, elevationClass } from "../_utils/constant";
import { ButtonGroupContext } from "./provide";
import type { ButtonOwnProps } from "./props";
export function useButton(props: ButtonOwnProps) {
  const config = useConfig();
  const group = useContext(ButtonGroupContext);
  const state = {
    status: props.status ?? group?.status ?? "default",
    variant: props.variant ?? group?.variant ?? "outline",
    shape: props.shape ?? group?.shape ?? "default",
    size: props.size ?? group?.size ?? config.size ?? "md",
    color: props.color ?? group?.color,
    textColor: props.textColor ?? group?.textColor,
    disabled: props.disabled ?? group?.disabled ?? false,
    stacked: props.stacked ?? group?.stacked ?? false,
    elevation: group ? undefined : elevationClass(props.elevation === true ? 1 : props.elevation ?? false, config.prefixCls),
  };
  const { color, textColor, variant, disabled } = state;
  const style: CSSProperties = disabled
    ? {}
    : {
        color: textColor || (variant !== "default" ? color : undefined),
        background:
          variant === "default"
            ? color
            : (variant === "tonal" || variant === "standard") && color
              ? `color-mix(in srgb, ${color} 16%, transparent)`
              : undefined,
        borderColor: variant === "standard" ? color : variant === "outline" ? textColor || color : undefined,
      };
  return { n: createNamespace("button", config.prefixCls).n, state, style, blocked: !!(disabled || props.loading) };
}
