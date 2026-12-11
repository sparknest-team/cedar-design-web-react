"use client";
import type { DatePoint } from "./time-zone";
import { alignTimeOption, scrollTimeOption } from "../time/scroll-column";
import { findVerticalTimeOption } from "../time/option-navigation";
import { Scrollbar } from "../scrollbar";
import { resolveTimeFormat } from "../time/time-format";
import { parseTimeValue, type TimeValue } from "../time/time-value";
import { anchorDirection } from "../trigger/anchor-direction";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { dateTimeDisabledPredicates } from "./date-time-rules";
import {
  dateUsesSeconds,
  outputDateValue,
  parseDateValue,
  resolveDateClock,
  type DateSide,
  type DateValue,
  type DateValueOptions,
} from "./date-value";
import type { DateRules } from "./date-rules";

type Unit = "hour" | "minute" | "second";
type Clock = [hour: number, minute: number, second: number];
export interface DateTimePickerOptions {
  className?: string;
  style?: CSSProperties;
  format?: string;
  defaultValue?: TimeValue | readonly (TimeValue | undefined)[];
  step?: Partial<Record<Unit, number>>;
  hideDisabledOptions?: boolean;
  use12Hours?: boolean;
}

type DateTimeOptions = DateValueOptions & { timePickerProps?: DateTimePickerOptions };

export function resolveDateTimeFormat(options: DateTimeOptions) {
  return resolveTimeFormat({
    format: options.timePickerProps?.format,
    defaultFormat: dateUsesSeconds(options) ? "HH:mm:ss" : "HH:mm",
    use12Hours: options.timePickerProps?.use12Hours,
  });
}

export function resolveDefaultDateClock(options: DateTimeOptions, side: DateSide = "start"): DatePoint | undefined {
  if (!options.showTime) return undefined;
  const seed = options.timePickerProps?.defaultValue;
  const value = Array.isArray(seed) ? seed[side === "end" ? 1 : 0] : seed as TimeValue | undefined;
  return typeof value === "string"
    ? parseTimeValue(value, { format: resolveDateTimeFormat(options).format })
    : parseDateValue(value, options);
}

function sequence(length: number, step = 1) {
  const stride =
    Number.isFinite(step) && step > 0 ? Math.max(1, Math.floor(step)) : 1;
  return Array.from(
    { length: Math.ceil(length / stride) },
    (_, i) => i * stride,
  );
}
export function timeColumnKeyboard(event: KeyboardEvent<HTMLDivElement>) {
  if (
    event.defaultPrevented ||
    event.keyCode === 229 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.nativeEvent.isComposing
  )
    return;
  const item = (event.target as HTMLElement).closest<HTMLElement>(
    "[role=option]",
  );
  const column = item?.closest<HTMLElement>("[role=listbox]");
  if (!column || !item) return;
  let target: HTMLElement | undefined;
  switch (event.key) {
    case "ArrowUp":
    case "ArrowDown":
    case "Home":
    case "End":
      target = findVerticalTimeOption(column, item, event.key);
      break;
    case "ArrowLeft":
    case "ArrowRight": {
      const columns = Array.from(
        event.currentTarget.querySelectorAll<HTMLElement>("[role=listbox]:not([aria-disabled=true]):not(:disabled)"),
      );
      const index = columns.indexOf(column);
      if (index < 0) return;
      const rtl = anchorDirection(column) === "rtl";
      const next = columns[index + ((event.key === "ArrowRight") !== rtl ? 1 : -1)];
      const enabled = next?.querySelectorAll<HTMLElement>("[role=option]:not([aria-disabled=true]):not(:disabled)");
      target = enabled && (Array.from(enabled).find(option => option.getAttribute("aria-selected") === "true") ?? enabled[0]);
      if (!target) return;
      break;
    }
    case "Enter":
    case " ":
      item.click();
      break;
    default:
      return;
  }
  event.preventDefault();
  event.stopPropagation();
  target?.focus();
}
interface Props {
  current: DatePoint;
  selected: boolean;
  readValue: () => DateValue | null | undefined;
  options: DateRules & { timePickerProps?: DateTimePickerOptions };
  side?: DateSide;
  overlayScrollbar?: boolean;
  blocked: boolean;
  select: (value: DateValue) => boolean;
}
export function DateTimeColumns({
  current,
  selected,
  readValue,
  options,
  side,
  blocked,
  overlayScrollbar,
  select,
}: Props) {
  const appearance = options.timePickerProps ?? {};
  const format = resolveDateTimeFormat(options);
  const initialClock = resolveDefaultDateClock(options, side);
  const seconds = format.useSeconds;
  const modelFormat = "YYYY-MM-DD HH:mm:ss Z";
  const model = current.format(modelFormat);
  const [draft, setDraft] = useState<{ model: string; clock: Clock } | null>(
    null,
  );
  const latestClock = useRef(draft);
  useLayoutEffect(() => {
    latestClock.current = draft?.model === model ? draft : null;
  }, [draft, model]);
  if (draft && draft.model !== model) setDraft(null);
  const initial = selected ? current : initialClock;
  const clock: Clock =
    draft?.model === model
      ? draft.clock
      : [
          initial?.hour() ?? 0,
          initial?.minute() ?? 0,
          initial?.second() ?? 0,
        ];
  const [h, m, s] = clock;
  const rules = dateTimeDisabledPredicates(current.toDate(), options, side);
  const pad = (v: number) => String(v).padStart(2, "0");
  function choose(unit: Unit | "period", value: number) {
    if (blocked) return;
    const selected = parseDateValue(readValue(), options);
    const date = selected ?? current;
    const model = date.format(modelFormat);
    const prior = latestClock.current;
    const initial = selected ?? initialClock;
    const [hour, minute, second] = prior?.model === model
      ? prior.clock
      : [initial?.hour() ?? 0, initial?.minute() ?? 0, initial?.second() ?? 0];
    const rules = dateTimeDisabledPredicates(date.toDate(), options, side);
    let next: Clock;
    switch (unit) {
      case "hour": {
        const hours = format.use12Hours ? value % 12 + (hour >= 12 ? 12 : 0) : value;
        if (rules.hours?.(hours)) return;
        next = [hours, minute, second];
        break;
      }
      case "minute":
        if (rules.minutes?.(value, hour)) return;
        next = [hour, value, second];
        break;
      case "second":
        if (rules.seconds?.(value, hour, minute)) return;
        next = [hour, minute, value];
        break;
      case "period":
        next = [hour % 12 + 12 * value, minute, second];
        break;
    }
    const point = resolveDateClock(date, next.map(pad).join(":"), options);
    const proposal = { model, clock: next };
    latestClock.current = proposal;
    const accepted = !!point && select(outputDateValue(point.toDate(), options));
    if (latestClock.current === proposal) {
      latestClock.current = accepted ? null : proposal;
      setDraft(latestClock.current);
    }
  }
  const columnProps = {
    hasSelection: !!initial || draft !== null,
    hideDisabledOptions: appearance.hideDisabledOptions,
    overlayScrollbar,
    blocked,
  };
  return (
    <div
      className={["c-timepicker", appearance.className]
        .filter(Boolean)
        .join(" ")}
      style={appearance.style}
      onKeyDown={timeColumnKeyboard}
    >
      {(format.columns.includes("H") || format.columns.includes("h")) && (
        <DateTimeColumn
          {...columnProps}
          label="Hours"
          items={sequence(24, appearance.step?.hour)
            .filter((hour) => !format.use12Hours || hour < 12 === h < 12)
            .map((value) => ({
              value,
              label: pad(format.use12Hours ? value % 12 || 12 : value),
              disabled: rules.hours?.(value),
            }))}
          active={h}
          apply={(value) => choose("hour", value)}
        />
      )}
      {format.columns.includes("m") && (
        <DateTimeColumn
          {...columnProps}
          label="Minutes"
          items={sequence(60, appearance.step?.minute).map((value) => ({
            value,
            label: pad(value),
            disabled: rules.minutes?.(value, h),
          }))}
          active={m}
          apply={(value) => choose("minute", value)}
        />
      )}
      {seconds && (
        <DateTimeColumn
          {...columnProps}
          label="Seconds"
          items={sequence(60, appearance.step?.second).map((value) => ({
            value,
            label: pad(value),
            disabled: rules.seconds?.(value, h, m),
          }))}
          active={s}
          apply={(value) => choose("second", value)}
        />
      )}
      {format.use12Hours && (
        <DateTimeColumn
          {...columnProps}
          label="AM/PM"
          items={[{ value: 0, label: "am" }, { value: 1, label: "pm" }]}
          active={h < 12 ? 0 : 1}
          apply={(value) => choose("period", value)}
        />
      )}
    </div>
  );
}

interface ColumnProps {
  label: string;
  items: { value: number; label: string; disabled?: boolean }[];
  active: number;
  hasSelection: boolean;
  hideDisabledOptions?: boolean;
  overlayScrollbar?: boolean;
  blocked: boolean;
  apply: (value: number) => void;
}

function DateTimeColumn({
  label,
  items,
  active,
  hasSelection,
  hideDisabledOptions,
  overlayScrollbar,
  blocked,
  apply,
}: ColumnProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const visibleItems = hideDisabledOptions ? items.filter((item) => !item.disabled) : items;
  const selectedIndex = hasSelection ? visibleItems.findIndex((item) => item.value === active) : -1;
  useLayoutEffect(() => {
    const list = listRef.current;
    const option = list?.children.item(selectedIndex);
    if (list?.parentElement && option) {
      return alignTimeOption(list.parentElement, option as HTMLElement, !!overlayScrollbar);
    }
  }, [active, selectedIndex, overlayScrollbar]);
  const list = (
    <ul ref={listRef} role="listbox" aria-label={label}>
      {visibleItems.map((item, index) => {
        const disabled = blocked || Boolean(item.disabled);
        const chosen = index === selectedIndex;
        return (
          <li
            key={item.value}
            className={[
              "c-timepicker-cell",
              disabled && "c-timepicker-cell-disabled",
              chosen && "c-timepicker-cell-selected",
            ].filter(Boolean).join(" ")}
            role="option"
            tabIndex={disabled ? -1 : 0}
            aria-selected={chosen}
            aria-disabled={disabled}
            onClick={(event) => {
              if (disabled) return;
              const column = listRef.current?.parentElement;
              if (column && overlayScrollbar && chosen) {
                scrollTimeOption(column, event.currentTarget, true);
              }
              apply(item.value);
            }}
          >
            <div className="c-timepicker-cell-inner">{item.label}</div>
          </li>
        );
      })}
    </ul>
  );
  return overlayScrollbar
    ? <Scrollbar outerClass="c-timepicker-column" disableHorizontal style={{ overflow: "hidden auto" }}>{list}</Scrollbar>
    : <div className="c-timepicker-column">{list}</div>;
}
