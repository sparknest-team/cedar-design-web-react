"use client";
import { useEffect, useRef, useState } from "react";
import dayjs from "dayjs";
import { Button } from "../button";
import { useI18n } from "../locale/runtime";
import { datePickerDefault } from "../locale/defaults/date-picker";
import { parseTimeValue } from "../time/time-value";
import { DateTimeColumns, resolveDateTimeFormat, resolveDefaultDateClock } from "./DateTimeColumns";
import { currentDateValue } from "./date-current";
import { isCalendarDateDisabled } from "./date-rules";
import { dateTimeDisabledPredicates } from "./date-time-rules";
import { outputDateValue, parseDateValue, resolveDateClock, type DateSide, type DateValue } from "./date-value";
import type { DatePoint } from "./time-zone";
import type { DatePanelOptions } from "./use-date-panel";

interface DateTimeBarProps {
  options: DatePanelOptions;
  selectedPoint: DatePoint | undefined;
  clockDay: DatePoint;
  readValue: () => DateValue | null | undefined;
  readClock?: () => DatePoint | undefined;
  side?: DateSide;
  blocked: boolean;
  canInteract?: () => boolean;
  datePlaceholder?: string;
  timePlaceholder?: string;
  onActivate?: () => void;
  onSelectDate: (day: dayjs.Dayjs) => void;
  onSelectTime: (value: DateValue) => boolean;
}

export function DateTimeBar({
  options,
  selectedPoint,
  clockDay,
  readValue,
  side,
  blocked,
  canInteract,
  datePlaceholder,
  timePlaceholder,
  onActivate,
  onSelectDate,
  onSelectTime,
}: DateTimeBarProps) {
  const { t } = useI18n(datePickerDefault);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const timeFieldRef = useRef<HTMLDivElement>(null);
  const timeInputRef = useRef<HTMLInputElement>(null);
  const suppressFocusOpenRef = useRef(false);
  const [timeOpen, setTimeOpen] = useState(false);
  const [dateFocused, setDateFocused] = useState(false);
  const [timeFocused, setTimeFocused] = useState(false);

  const resolvedTimeFormat = resolveDateTimeFormat(options);
  const formattedDate = selectedPoint ? selectedPoint.format("YYYY-MM-DD") : "";
  const formattedTime = selectedPoint ? selectedPoint.format(resolvedTimeFormat.format) : "";

  const [dateDraft, setDateDraft] = useState<{ base: string; text: string } | null>(null);
  const [timeDraft, setTimeDraft] = useState<{ base: string; text: string } | null>(null);

  const dateText = dateDraft?.base === formattedDate ? dateDraft.text : formattedDate;
  const timeText = timeDraft?.base === formattedTime ? timeDraft.text : formattedTime;

  const listeningOutside = timeOpen || dateFocused || timeFocused;

  useEffect(() => {
    if (!listeningOutside) return;
    const fieldEl = timeFieldRef.current ?? dateInputRef.current;
    const doc = fieldEl?.ownerDocument ?? document;
    function isElementActive(el: HTMLElement) {
      const root = el.getRootNode?.() as Document | ShadowRoot | undefined;
      return (root?.activeElement ?? doc.activeElement) === el;
    }
    function onPointerDown(event: MouseEvent) {
      const path = typeof event.composedPath === "function" ? event.composedPath() : undefined;
      const dateEl = dateInputRef.current;
      if (dateEl) {
        const insideDate = path ? path.includes(dateEl) : dateEl.contains(event.target as Node);
        if (!insideDate && (dateFocused || isElementActive(dateEl))) {
          dateEl.blur();
        }
      }
      const el = timeFieldRef.current;
      const timeEl = timeInputRef.current;
      if (el) {
        const inside = path ? path.includes(el) : el.contains(event.target as Node);
        if (!inside) {
          setTimeOpen(false);
          if (timeEl && (timeFocused || isElementActive(timeEl))) {
            timeEl.blur();
          }
        }
      }
    }
    doc.addEventListener("mousedown", onPointerDown, true);
    return () => doc.removeEventListener("mousedown", onPointerDown, true);
  }, [listeningOutside, dateFocused, timeFocused]);

  function parseManualDate(raw: string): string | undefined {
    const match = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(raw);
    const iso = match
      ? `${match[1]}-${match[2]!.padStart(2, "0")}-${match[3]!.padStart(2, "0")}`
      : raw;
    const parsed = dayjs(iso, "YYYY-MM-DD", true);
    return parsed.isValid() && parsed.format("YYYY-MM-DD") === iso ? iso : undefined;
  }

  function commitDateInput(): boolean {
    if (!dateDraft || dateDraft.base !== formattedDate) return false;
    const raw = dateDraft.text.trim();
    setDateDraft(null);
    if (!raw || raw === formattedDate || blocked) return false;
    const iso = parseManualDate(raw);
    if (!iso) return false;
    const civil = parseDateValue(iso, { ...options, valueFormat: "YYYY-MM-DD" });
    if (!civil || isCalendarDateDisabled(civil.toDate(), options, side)) return false;
    onSelectDate(dayjs.utc(iso));
    return true;
  }

  function parseManualTime(raw: string) {
    const direct = parseTimeValue(raw, {
      format: resolvedTimeFormat.format,
      use12Hours: resolvedTimeFormat.use12Hours,
    });
    if (direct) return direct;
    if (!resolvedTimeFormat.use12Hours) {
      if (resolvedTimeFormat.useSeconds) {
        const m = /^(\d{1,2}):(\d{1,2}):(\d{1,2})$/.exec(raw);
        if (m) {
          const h = Number(m[1]);
          const min = Number(m[2]);
          const s = Number(m[3]);
          if (h <= 23 && min <= 59 && s <= 59) {
            return parseTimeValue(
              `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}:${String(s).padStart(2, "0")}`,
              { format: "HH:mm:ss" },
            );
          }
        }
      } else {
        const m = /^(\d{1,2}):(\d{1,2})$/.exec(raw);
        if (m) {
          const h = Number(m[1]);
          const min = Number(m[2]);
          if (h <= 23 && min <= 59) {
            return parseTimeValue(
              `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`,
              { format: "HH:mm" },
            );
          }
        }
      }
    }
    return undefined;
  }

  function commitTimeInput(): boolean {
    if (!timeDraft || timeDraft.base !== formattedTime) return false;
    const raw = timeDraft.text.trim();
    setTimeDraft(null);
    if (!raw || raw === formattedTime || blocked) return false;
    const parsed = parseManualTime(raw);
    if (!parsed) return false;
    const baseDate = selectedPoint ?? clockDay;
    const rules = dateTimeDisabledPredicates(baseDate.toDate(), options, side);
    if (
      rules.hours?.(parsed.hour()) ||
      rules.minutes?.(parsed.minute(), parsed.hour()) ||
      rules.seconds?.(parsed.second(), parsed.hour(), parsed.minute())
    ) {
      return false;
    }
    const pad = (v: number) => String(v).padStart(2, "0");
    const point = resolveDateClock(
      baseDate,
      `${pad(parsed.hour())}:${pad(parsed.minute())}:${pad(parsed.second())}`,
      options,
    );
    if (!point) return false;
    return onSelectTime(outputDateValue(point.toDate(), options));
  }

  const nowPoint = parseDateValue(currentDateValue(options), options);
  const nowRules = nowPoint ? dateTimeDisabledPredicates((selectedPoint ?? nowPoint).toDate(), options, side) : undefined;
  const nowDisabled = Boolean(
    blocked ||
      !nowPoint ||
      nowRules?.hours?.(nowPoint.hour()) ||
      nowRules?.minutes?.(nowPoint.minute(), nowPoint.hour()) ||
      nowRules?.seconds?.(nowPoint.second(), nowPoint.hour(), nowPoint.minute()),
  );

  function selectNowTime() {
    if (options.showNowButton === false || blocked || nowDisabled || !nowPoint) return;
    const baseDate = selectedPoint ?? nowPoint;
    const pad = (v: number) => String(v).padStart(2, "0");
    const point = resolveDateClock(
      baseDate,
      `${pad(nowPoint.hour())}:${pad(nowPoint.minute())}:${pad(nowPoint.second())}`,
      options,
    );
    if (point) {
      setTimeDraft(null);
      onSelectTime(outputDateValue(point.toDate(), options));
    }
  }

  function confirmTimePopover() {
    const committed = commitTimeInput();
    if (!blocked && !selectedPoint && !committed) {
      const seed = resolveDefaultDateClock(options, side);
      const pad = (v: number) => String(v).padStart(2, "0");
      const clock = seed
        ? `${pad(seed.hour())}:${pad(seed.minute())}:${pad(seed.second())}`
        : "00:00:00";
      const point = resolveDateClock(clockDay, clock, options);
      if (point) onSelectTime(outputDateValue(point.toDate(), options));
    }
    setTimeOpen(false);
    setTimeFocused(false);
    timeInputRef.current?.blur();
  }

  const resolvedDatePlaceholder = datePlaceholder ?? t("datePicker.placeholder.date");
  const resolvedTimePlaceholder = timePlaceholder ?? t("datePicker.placeholder.time");
  const isPopoverOpen = timeOpen && !blocked;

  return (
    <div className="c-picker-datetime-bar">
      <div className="c-picker-datetime-field c-picker-datetime-field--date">
        <input
          ref={dateInputRef}
          type="text"
          className="c-picker-datetime-input c-picker-datetime-input--date"
          value={dateText}
          placeholder={resolvedDatePlaceholder}
          aria-label={resolvedDatePlaceholder}
          disabled={blocked}
          autoComplete="off"
          onMouseDown={(e) => e.stopPropagation()}
          onFocus={() => {
            setDateFocused(true);
            onActivate?.();
            setTimeOpen(false);
          }}
          onChange={(e) => setDateDraft({ base: formattedDate, text: e.currentTarget.value })}
          onBlur={() => {
            setDateFocused(false);
            commitDateInput();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commitDateInput();
              dateInputRef.current?.blur();
            } else if (e.key === "Escape" && dateDraft) {
              e.preventDefault();
              e.stopPropagation();
              setDateDraft(null);
            }
          }}
        />
      </div>
      <div
        ref={timeFieldRef}
        className={["c-picker-datetime-field", "c-picker-datetime-field--time", isPopoverOpen && "is-open"]
          .filter(Boolean)
          .join(" ")}
        onKeyDown={(e) => {
          if (e.key === "Escape" && isPopoverOpen) {
            e.preventDefault();
            e.stopPropagation();
            setTimeDraft(null);
            setTimeOpen(false);
            if (timeFieldRef.current?.contains(timeFieldRef.current.ownerDocument.activeElement)) {
              suppressFocusOpenRef.current = true;
              timeInputRef.current?.focus({ preventScroll: true });
              suppressFocusOpenRef.current = false;
            }
          }
        }}
      >
        <input
          ref={timeInputRef}
          type="text"
          className={["c-picker-datetime-input", "c-picker-datetime-input--time", isPopoverOpen && "is-open"]
            .filter(Boolean)
            .join(" ")}
          value={timeText}
          placeholder={resolvedTimePlaceholder}
          aria-label={resolvedTimePlaceholder}
          aria-expanded={isPopoverOpen}
          aria-haspopup="dialog"
          disabled={blocked}
          autoComplete="off"
          onMouseDown={(e) => e.stopPropagation()}
          onClick={() => {
            if (!blocked && canInteract?.() !== false) {
              onActivate?.();
              setTimeOpen(true);
            }
          }}
          onFocus={() => {
            setTimeFocused(true);
            if (suppressFocusOpenRef.current) return;
            if (!blocked && canInteract?.() !== false) {
              onActivate?.();
              setTimeOpen(true);
            }
          }}
          onChange={(e) => setTimeDraft({ base: formattedTime, text: e.currentTarget.value })}
          onBlur={() => {
            setTimeFocused(false);
            commitTimeInput();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commitTimeInput();
              setTimeOpen(false);
              setTimeFocused(false);
              timeInputRef.current?.blur();
            } else if (e.key === "ArrowDown" && !isPopoverOpen && !blocked) {
              e.preventDefault();
              setTimeOpen(true);
            }
          }}
        />
        {isPopoverOpen && (
          <div className="c-picker-datetime-popover" role="dialog" aria-label={t("datePicker.selectTime")}>
            <DateTimeColumns
              current={clockDay}
              selected={Boolean(selectedPoint)}
              readValue={readValue}
              options={options}
              side={side}
              blocked={blocked}
              select={(val) => {
                setTimeDraft(null);
                return onSelectTime(val);
              }}
            />
            <div className="c-timepicker-footer-btn-wrapper">
              {options.showNowButton !== false && (
                <Button variant="outline" size="xs" disabled={blocked || nowDisabled} onClick={selectNowTime}>
                  {t("datePicker.now")}
                </Button>
              )}
              <Button status="primary" size="xs" disabled={blocked} onClick={confirmTimePopover}>
                {t("datePicker.confirmButtonText")}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
