import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, type KeyboardEvent, type MouseEvent as ReactMouseEvent } from "react";
import { hsvToRgb } from "../_utils/color";
import { useConfig } from "../config-provider/context";
import { useI18n } from "../locale/runtime";
import { colorPickerDefault } from "../locale/defaults/color-picker";
import type { useColorValue } from "./use-color-value";

type PickerValue = ReturnType<typeof useColorValue>;
type Props = Pick<PickerValue, "current" | "propose"> & {
  kind: "palette" | "hue" | "alpha";
  disabled?: boolean;
};
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function ColorControl({ current, propose, kind, disabled }: Props) {
  const prefix = (useConfig().prefixCls ?? "c") + "-color-picker";
  const { colorPicker: labels } = useI18n(colorPickerDefault).i18nMessage;
  const active = useRef<(() => void) | undefined>(undefined);
  const latest = useRef(propose);
  useLayoutEffect(() => { latest.current = propose; });
  useLayoutEffect(() => () => active.current?.(), [disabled, kind]);

  function start(event: ReactMouseEvent<HTMLDivElement>) {
    if (disabled || event.button !== 0) return;
    const node = event.currentTarget;
    const view = node.ownerDocument.defaultView;
    if (!view) return;
    event.preventDefault();
    active.current?.();
    function update(e: MouseEvent) {
      const box = node.getBoundingClientRect();
      const x = node.clientWidth ? clamp((e.clientX - box.left - node.clientLeft) / node.clientWidth) : 0;
      const y = node.clientHeight ? clamp((e.clientY - box.top - node.clientTop) / node.clientHeight) : 0;
      latest.current(color => kind === "palette"
        ? { ...color, s: x, v: 1 - y }
        : { ...color, [kind === "hue" ? "h" : "a"]: x });
    }
    function end() {
      if (active.current !== end) return;
      active.current = undefined;
      view!.removeEventListener("mousemove", move);
      view!.removeEventListener("mouseup", end);
      view!.removeEventListener("contextmenu", end);
      view!.removeEventListener("blur", end);
    }
    function move(e: MouseEvent) {
      if (active.current !== end) return;
      if (!e.buttons) { end(); return; }
      e.preventDefault();
      update(e);
    }
    active.current = end;
    view.addEventListener("mousemove", move);
    view.addEventListener("mouseup", end);
    view.addEventListener("contextmenu", end);
    view.addEventListener("blur", end);
    update(event.nativeEvent);
  }

  const palette = kind === "palette";
  const hue = kind === "hue";
  const position = hue ? current.h : current.a;
  function keydown(e: KeyboardEvent<HTMLDivElement>) {
    if (disabled) return;
    const dx = Number(e.key === "ArrowRight") - Number(e.key === "ArrowLeft");
    const dy = Number(e.key === "ArrowUp") - Number(e.key === "ArrowDown");
    if (palette) {
      if (!dx && !dy) return;
      const step = e.shiftKey ? 0.1 : 0.01;
      propose(color => {
        const s = clamp(color.s + dx * step), v = clamp(color.v + dy * step);
        if (s === color.s && v === color.v) return;
        e.preventDefault();
        return { ...color, s, v };
      });
    } else {
      if (!dx && !dy && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      const channel = hue ? "h" : "a";
      propose(color => {
        const next = e.key === "Home" ? 0 : e.key === "End" ? 1 : clamp(color[channel] + (dx + dy) * 0.01);
        return { ...color, [channel]: next };
      });
    }
  }

  const common = { tabIndex: disabled ? -1 : 0, "aria-disabled": disabled || undefined, onMouseDown: start, onKeyDown: keydown };
  const rgb = hsvToRgb(current.h, palette ? 1 : current.s, palette ? 1 : current.v);
  const channels = [rgb.r, rgb.g, rgb.b].join(", ");
  if (palette) return (
    <div {...common} role="application" aria-label={labels.palette}
      aria-valuetext={`${labels.saturation} ${Math.round(current.s * 100)}%, ${labels.brightness} ${Math.round(current.v * 100)}%`}
      className={prefix + "-palette"} style={{ backgroundColor: `rgb(${channels})` }}>
      <div className={prefix + "-handler"} style={{ left: current.s * 100 + "%", top: (1 - current.v) * 100 + "%" }} />
    </div>
  );
  const max = hue ? 360 : 100;
  const slider = (
    <div {...common} role="slider" aria-label={hue ? labels.hue : labels.opacity}
      aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.round(position * max)}
      className={`${prefix}-control-bar ${prefix}-control-bar-${kind}`}
      style={hue ? undefined : { background: `linear-gradient(to right, transparent, rgb(${channels}))` }}>
      <div className={prefix + "-handler"} style={{ left: position * 100 + "%", color: `rgba(${channels}, ${current.a})` }} />
    </div>
  );
  return hue ? slider : <div className={prefix + "-control-bar-bg"}>{slider}</div>;
}
