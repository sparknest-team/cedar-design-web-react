import type { HTMLAttributes, ReactNode } from "react";

export type CalendarMode = "month" | "year";
export type CalendarInstance = HTMLDivElement;
export interface CalendarProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "children"> {
  value?: Date;
  defaultValue?: Date;
  mode?: CalendarMode;
  defaultMode?: CalendarMode;
  modes?: readonly CalendarMode[];
  allowSelect?: boolean;
  panel?: boolean;
  panelWidth?: number;
  panelTodayBtn?: boolean;
  dayStartOfWeek?: 0 | 1;
  isWeek?: boolean;
  onChange?: (date: Date) => void;
  onValueChange?: (date: Date) => void;
  onPanelChange?: (date: Date) => void;
  onModeChange?: (mode: CalendarMode) => void;
  renderCell?: (scope: {year: number; month: number; date: number}) => ReactNode;
  renderHeader?: (scope: {year: number; month: number}) => ReactNode;
}
export type CalendarEmits = Pick<CalendarProps, "onChange" | "onValueChange" | "onPanelChange" | "onModeChange">;
export type CalendarSlots = Pick<CalendarProps, "renderCell" | "renderHeader">;

export const calendarProps = {
  value: {type: Date}, defaultValue: {type: Date},
  mode: {type: String}, defaultMode: {type: String, default: "month"},
  modes: {type: Array, default: () => ["month", "year"]},
  allowSelect: {type: Boolean, default: true}, panel: {type: Boolean, default: false},
  panelWidth: {type: Number}, panelTodayBtn: {type: Boolean, default: false},
  dayStartOfWeek: {type: Number, default: 0}, isWeek: {type: Boolean, default: false},
} as const;
