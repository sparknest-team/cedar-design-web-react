import { useState } from "react";
import {
  expandSchedulerRecurrences,
  getSchedulerRange,
  schedulerDate,
  schedulerDateKey,
  type SchedulerRecurringEvent,
} from "@cedar-design/ui-react/scheduler/core";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const presets = [
  { label: "每月 31 日", value: "day31" },
  { label: "每月最后一个工作日", value: "weekday" },
  { label: "每月第二个星期一", value: "monday" },
  { label: "每年 2 月 29 日", value: "leap" },
];
export default function CalendarRecurrence() {
  const [preset, setPreset] = useState("day31");
  const [interval, setInterval] = useState(1);
  const [count, setCount] = useState(6);
  const [lastDay, setLastDay] = useState(false);
  const [date, setDate] = useState("2026-01-31");
  const [range, setRange] = useState(() => getSchedulerRange(date, "month"));

  const start =
    preset === "leap"
      ? "2024-02-29"
      : preset === "day31"
        ? "2026-01-31"
        : "2026-01-01";
  const series: SchedulerRecurringEvent[] = [
    {
      event: {
        id: "calendar-plan",
        title: presets.find((item) => item.value === preset)!.label,
        start: `${start}T09:00:00`,
        end: `${start}T10:00:00`,
      },
      rule: {
        frequency: preset === "leap" ? "yearly" : "monthly",
        interval: interval || 1,
        count: count || 1,
        ...(preset === "weekday"
          ? { weekOfMonth: -1, daysOfWeek: [1, 2, 3, 4, 5] }
          : preset === "monday"
            ? { weekOfMonth: 2, daysOfWeek: [1] }
            : {
                overflow: lastDay ? ("last-day" as const) : ("skip" as const),
              }),
      },
    },
  ];
  const events = expandSchedulerRecurrences(series, range);
  const first = schedulerDate(series[0].event.start!);
  const end = new Date(first);
  end.setFullYear(end.getFullYear() + 40);
  const preview = expandSchedulerRecurrences(series, {
    start: first,
    end,
  }).slice(0, 10);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          按月、按年安排任务。无效日期可选择跳过或落到月底；“最后一个工作日”仅按周一至周五计算，不包含节假日调休。
        </CAlert>
        <CSpace direction="column" align="stretch" wrap>
          <CFormItem layout="vertical" size="sm" label="月年重复规则">
            <CRadioGroup
              aria-label="月年重复规则"
              value={preset}
              options={presets}
              variant="enclosed"
              size="sm"
              onValueChange={(v) => {
                setPreset(String(v));
                setDate(v === "leap" ? "2024-02-29" : "2026-01-01");
              }}
            />
          </CFormItem>
          <CInputNumber
            aria-label="月年重复间隔"
            value={interval}
            min={1}
            max={12}
            onValueChange={(v) => setInterval(Number(v) || 1)}
          />
          <CTag>{preset === "leap" ? "年一次" : "个月一次"}</CTag>
          <CInputNumber
            aria-label="月年重复次数"
            value={count}
            min={1}
            max={10}
            onValueChange={(v) => setCount(Number(v) || 1)}
          />
          <CTag>次后结束</CTag>
          {(preset === "day31" || preset === "leap") && (
            <CCheckbox
              checked={lastDay}
              onValueChange={(v) => setLastDay(v === true)}
            >
              缺少该日期时落到月底
            </CCheckbox>
          )}
        </CSpace>
        <CTag>未来 40 年内的前 {preview.length} 次安排（点日期定位）</CTag>
        <CSpace wrap>
          {preview.map((item) => (
            <CButton
              key={item.id}
              onClick={() => setDate(schedulerDateKey(item.start!))}
            >
              {schedulerDateKey(item.start!)}
            </CButton>
          ))}
        </CSpace>
        <CScheduler
          date={date}
          onDateChange={(v) => setDate(schedulerDateKey(v))}
          value={events}
          defaultMode="month"
          readOnly
          onRangeChange={setRange}
        />
      </CSpace>
    </CConfigProvider>
  );
}
