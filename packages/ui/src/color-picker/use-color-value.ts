import { useRef, useState } from "react";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { formatInputToHSVA, hsvToRgb, rgbaToHex, rgbToHex } from "../_utils/color";

type HSVA = ReturnType<typeof formatInputToHSVA>;
interface ColorValueOptions {
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  disabledAlpha?: boolean;
  format?: "rgb" | "hex";
  onValueChange?: (value: string) => void;
  onChange?: (value: string) => void;
}

function serialize(color: HSVA, { format, disabledAlpha }: ColorValueOptions) {
  const { r, g, b } = hsvToRgb(color.h, color.s, color.v);
  const translucent = !disabledAlpha && color.a < 1;
  if (format === "rgb") {
    return translucent ? `rgba(${r}, ${g}, ${b}, ${color.a.toFixed(2)})` : `rgb(${r}, ${g}, ${b})`;
  }
  return "#" + (translucent ? rgbaToHex(r, g, b, color.a) : rgbToHex(r, g, b));
}

export function useColorValue(options: ColorValueOptions) {
  const { value, defaultValue, disabled, onValueChange, onChange } = options;
  const [draft, setDraft] = useState(() => formatInputToHSVA(value ?? defaultValue ?? ""));
  const authoritative = value === undefined ? draft : formatInputToHSVA(value);
  const formatted = serialize(authoritative, options);
  // Keep an equivalent draft's hue without accepting a different exposed value.
  const current = authoritative === draft || serialize(draft, options) === formatted ? draft : authoritative;
  if (current !== draft) setDraft(current);
  const latest = useRef(current);
  useLayoutEffect(() => { latest.current = current; });
  function propose(update: HSVA | ((previous: HSVA) => HSVA | undefined)) {
    if (disabled) return;
    const previous = latest.current;
    const next = typeof update === "function" ? update(previous) : update;
    if (!next) return;
    latest.current = next;
    setDraft(next);
    const nextValue = serialize(next, options);
    if (nextValue !== serialize(previous, options)) {
      onValueChange?.(nextValue);
      onChange?.(nextValue);
    }
  }
  return { current, formatted, propose };
}
