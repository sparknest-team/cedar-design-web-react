import { useState } from "react";
import type { SchedulerProps } from "@cedar-design/ui-react/scheduler";
import {
  expandSchedulerRecurrences,
  getSchedulerAvailabilityIssues,
  getSchedulerCalendarDisabledRanges,
  getSchedulerRange,
  schedulerDate,
  schedulerDateKey,
  SchedulerError,
  type SchedulerBusinessCalendar,
  type SchedulerEvent,
} from "@cedar-design/ui-react/scheduler/core";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const overrides: NonNullable<SchedulerBusinessCalendar["overrides"]> = [
  ...[16, 17, 18, 19, 20].map((day) => ({
    date: `2026-02-${day}`,
    working: false,
    label: "模拟春节休假",
  })),
  { date: "2026-02-14", working: true, label: "模拟补班" },
  { date: "2026-02-27", working: false, label: "企业休假" },
  { date: "2026-02-28", working: true, label: "模拟补班" },
];
const hours = [
  { daysOfWeek: [0, 1, 2, 3, 4, 5, 6], startMinute: 540, endMinute: 1080 },
];
const initialEvents: SchedulerEvent[] = [
  {
    id: "regular-job",
    title: "常规工作日任务",
    start: "2026-02-26T10:00:00",
    end: "2026-02-26T11:00:00",
  },
];
export default function BusinessCalendar() {
  const [enabled, setEnabled] = useState(true);
  const [range, setRange] = useState(() =>
    getSchedulerRange("2026-02-26", "week"),
  );
  const [bookings, setBookings] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const calendar = { overrides: enabled ? overrides : [] };
  const settlements = expandSchedulerRecurrences(
    [
      {
        event: {
          id: "settlement",
          title: "月末结算",
          start: "2026-02-01T09:00:00",
          end: "2026-02-01T10:00:00",
        },
        rule: {
          frequency: "monthly",
          weekOfMonth: -1,
          businessCalendar: calendar,
          count: 3,
        },
      },
    ],
    { start: new Date(2026, 1, 1), end: new Date(2026, 4, 1) },
  );
  const validateCalendar: NonNullable<SchedulerProps["beforeTransaction"]> = ({ changes }) => {
    for (const change of changes) {
      if (
        change.type === "remove" ||
        change.event.start == null ||
        change.event.end == null
      )
        continue;
      // Editor changes can extend outside the visible window: validate the full proposal.
      const disabledRanges = getSchedulerCalendarDisabledRanges(calendar, {
        start: schedulerDate(change.event.start),
        end: schedulerDate(change.event.end),
      });
      const issues = getSchedulerAvailabilityIssues(change.event, {
        disabledRanges,
      });
      if (issues.length)
        throw new SchedulerError("unavailable", "日程包含非工作日", issues);
    }
  };
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          以下日期均为模拟企业日历，不是官方放假通知。示例包含模拟春节休假、周末补班和月末企业休假；同一配置用于月末工作日计算和预约校验。
        </CAlert>
        <CCheckbox
          checked={enabled}
          onChange={(v) => setEnabled(v === true)}
        >
          启用模拟休假与补班
        </CCheckbox>
        <CSpace wrap>
          {settlements.map((item) => (
            <CTag key={item.id}>结算日：{schedulerDateKey(item.start!)}</CTag>
          ))}
        </CSpace>
        <CTag>
          2 月 27 日企业休假、28
          日周六补班。可尝试新增或移动任务，对比开关前后的保存结果。
        </CTag>
        <CScheduler
          value={bookings}
          onChange={setBookings}
          defaultDate="2026-02-26"
          defaultMode="week"
          workingHours={hours}
          disabledRanges={getSchedulerCalendarDisabledRanges(calendar, range)}
          beforeTransaction={validateCalendar}
          onRangeChange={setRange}
        />
      </CSpace>
    </CConfigProvider>
  );
}
