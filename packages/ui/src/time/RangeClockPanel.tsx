"use client";
import type { ReactNode } from "react";

interface RangeClockPanelProps {
  label: string;
  clock?: string;
  nextDayLabel?: string;
  active: boolean;
  showTitle: boolean;
  disabled?: boolean;
  onActivate: () => void;
  children: ReactNode;
}

export function RangeClockPanel({label, clock, nextDayLabel, active, showTitle, disabled, onActivate, children}: RangeClockPanelProps) {
  return <div className="c-timepicker-range-panel" role="group" aria-label={label}
    onFocus={() => { if (!disabled) onActivate(); }}>
    {showTitle && <button type="button" className="c-timepicker-range-panel-title"
      aria-pressed={active} disabled={disabled} onClick={onActivate}>
      <span>{label}{nextDayLabel && <span className="c-timepicker-range-next-day"> {nextDayLabel}</span>}</span>
      <small>{clock || "—"}</small>
    </button>}
    {children}
  </div>;
}
