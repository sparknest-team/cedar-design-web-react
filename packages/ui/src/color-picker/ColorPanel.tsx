import { forwardRef, useState, type HTMLAttributes } from "react";
import { formatInputToRgb, hsvToRgb, rgbToHex, rgbToHsv } from "../_utils/color";
import { Input, InputGroup } from "../input";
import InputNumber from "../input-number";
import Select from "../select";
import { useConfig } from "../config-provider/context";
import { useI18n } from "../locale/runtime";
import { colorPickerDefault } from "../locale/defaults/color-picker";
import { ColorControl } from "./ColorControl";
import { colors } from "./colors";
import type { useColorValue } from "./use-color-value";

type Model = ReturnType<typeof useColorValue>;
type Format = "hex" | "rgb";
interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  model: Model;
  format?: Format;
  disabled?: boolean;
  disabledAlpha?: boolean;
  showPreset?: boolean;
  showHistory?: boolean;
  presetColors?: readonly string[];
  historyColors?: readonly string[];
}

const channels = { r: "red", g: "green", b: "blue" } as const;

function HexInput({ model, disabled, label, prefix }: { model: Model; disabled?: boolean; label: string; prefix: string }) {
  const { current, propose } = model;
  const { r, g, b } = hsvToRgb(current.h, current.s, current.v);
  const hex = rgbToHex(r, g, b);
  const [draft, setDraft] = useState<{ base: string; text: string }>();
  if (draft && draft.base !== hex) setDraft(undefined);

  function commit(text: string) {
    if (disabled) return;
    setDraft(undefined);
    const value = text.replace(/[^a-f0-9]/gi, "");
    propose(color => {
      const currentRgb = hsvToRgb(color.h, color.s, color.v);
      if (value.toUpperCase() === rgbToHex(currentRgb.r, currentRgb.g, currentRgb.b)) return;
      const parsed = (value.length === 3 || value.length === 6) && formatInputToRgb(value);
      const rgb = parsed || { r: 255, g: 0, b: 0 };
      return { ...rgbToHsv(rgb.r, rgb.g, rgb.b), a: color.a };
    });
  }

  return <Input size="xs" className={prefix + "-input-hex"} prefix="#" maxLength={6}
    aria-label={label} disabled={disabled} value={draft?.text ?? hex}
    onChange={text => setDraft({ base: hex, text: text ?? "" })}
    onCommit={text => commit(text ?? "")} onPaste={event => {
      const text = event.clipboardData.getData("text/plain");
      if (text && !disabled) { event.preventDefault(); commit(text); }
    }} />;
}

export const ColorPanel = forwardRef<HTMLDivElement, PanelProps>(function ColorPanel({ model, format = "hex", disabled, disabledAlpha, showHistory, showPreset,
  historyColors, presetColors = colors, className, ...attrs }, ref) {
  const [mode, setMode] = useState(format);
  const prefix = (useConfig().prefixCls ?? "c") + "-color-picker";
  const { colorPicker: labels } = useI18n(colorPickerDefault).i18nMessage;
  const { current, propose } = model;
  const rgb = hsvToRgb(current.h, current.s, current.v);
  const common = { current, propose, disabled };

  function swatches(label: string, values: readonly string[] = []) {
    return <div className={prefix + "-colors-section"}>
      <div className={prefix + "-colors-text"}>{label}</div>
      <div className={prefix + "-colors-wrapper"}>{values.length
        ? <div className={prefix + "-colors-list"}>{values.map((color, index) =>
          <button key={color + index} type="button" aria-label={`Select color ${color}`} disabled={disabled}
            className={prefix + "-color-block"} style={{ backgroundColor: color }} onClick={() => {
              const parsed = formatInputToRgb(color);
              if (parsed) propose({ ...rgbToHsv(parsed.r, parsed.g, parsed.b), a: parsed.a ?? 1 });
            }}><span className={prefix + "-block"} style={{ backgroundColor: color }} /></button>)}</div>
        : <span className={prefix + "-colors-empty"}>{labels.empty}</span>}</div>
    </div>;
  }
  return <div {...attrs} ref={ref} aria-disabled={disabled || undefined} className={[prefix + "-panel", disabled && prefix + "-panel-disabled", className].filter(Boolean).join(" ")}>
    <ColorControl {...common} kind="palette" />
    <div className={prefix + "-panel-control"}>
      <div className={prefix + "-control-wrapper"}>
        <div><ColorControl {...common} kind="hue" />{!disabledAlpha && <ColorControl {...common} kind="alpha" />}</div>
        <div className={prefix + "-preview"} style={{ backgroundColor: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${current.a})` }} />
      </div>
      <div className={prefix + "-input-wrapper"}>
        <Select editMode="direct" size="xs" clearable={false} filterable={false}
          className={prefix + "-select"} aria-label={labels.format ?? "Hex / RGB"} value={mode} disabled={disabled}
          options={[{ value: "hex", label: "Hex" }, { value: "rgb", label: "RGB" }]}
          triggerProps={{ popupClass: prefix + "-select-popup", unmountOnClose: true }}
          onChange={next => { if (next === "hex" || next === "rgb") setMode(next); }} />
        <div className={prefix + "-group-wrapper"}><InputGroup className={prefix + "-input-group"}>
          {mode === "hex" ? <HexInput prefix={prefix} model={model} disabled={disabled} label={labels.hex} /> :
            (Object.keys(channels) as (keyof typeof channels)[]).map(channel =>
              <InputNumber key={channel} size="xs" mode="input" disabled={disabled} min={0} max={255}
                aria-label={labels[channels[channel]]} value={rgb[channel]}
                onChange={value => propose(color => {
                  const next = { ...hsvToRgb(color.h, color.s, color.v), [channel]: value ?? 0 };
                  return { ...rgbToHsv(next.r, next.g, next.b), a: color.a };
                })} />)}
          {!disabledAlpha && <InputNumber size="xs" disabled={disabled} className={prefix + "-input-alpha"} min={0} max={100}
            aria-label={labels.opacity} suffix="%" value={Math.round(current.a * 100)}
            onChange={value => propose(color => ({ ...color, a: (value ?? 0) / 100 }))} />}
        </InputGroup></div>
      </div>
    </div>
    {(showHistory || showPreset) && <div className={prefix + "-panel-colors"}>
      {showHistory && swatches(labels.history, historyColors)}{showPreset && swatches(labels.preset, presetColors)}
    </div>}
  </div>;
});
