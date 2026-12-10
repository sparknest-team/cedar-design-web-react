import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import {
  SchedulerError,
  applySchedulerChange,
  diffSchedulerEvents,
  expandSchedulerRecurrences,
  getSchedulerRange,
  setSchedulerRecurrenceException,
  type SchedulerEvent,
  type SchedulerRecurrenceException,
} from "@cedar-design/ui-react/scheduler/core";

const seed = {
  id: "weekly-review",
  title: "项目同步会",
  start: "2026-09-07T09:00:00",
  end: "2026-09-07T10:00:00",
  resourceIds: ["design", "dev"],
};
const resources = [
  { id: "design", label: "林夏 · 设计" },
  { id: "dev", label: "陈舟 · 前端" },
];

const frequencies = [
  { label: "每天", value: "daily" },
  { label: "每周", value: "weekly" },
];

export default function RecurrenceExceptions() {
  const [frequency, setFrequency] = useState<"weekly" | "daily">("weekly");
  const [interval, setInterval] = useState(1);
  const [count, setCount] = useState(12);
  const [exceptions, setExceptions] = useState<SchedulerRecurrenceException[]>(
    [],
  );
  const [standalone, setStandalone] = useState<SchedulerEvent[]>([]);
  const [range, setRange] = useState(() =>
    getSchedulerRange("2026-09-09", "week"),
  );
  const rule = {
    frequency,
    interval,
    count,
    daysOfWeek: frequency === "weekly" ? [1, 3, 5] : undefined,
  };
  const occurrences = expandSchedulerRecurrences(
    [{ event: seed, rule }],
    range,
    { exceptions },
  );
  const originals = new Map(occurrences.map((event) => [event.id, event]));
  const events = [...occurrences, ...standalone];

  function save(next: SchedulerEvent[]) {
    let updatedExceptions = exceptions;
    let updatedStandalone = standalone;
    for (const change of diffSchedulerEvents(events, next)) {
      const original = originals.get(change.event.id);
      if (original) {
        updatedExceptions = setSchedulerRecurrenceException(
          updatedExceptions,
          original,
          change.type === "remove" ? undefined : change.event,
        );
      } else {
        updatedStandalone = applySchedulerChange(updatedStandalone, change);
      }
    }
    setExceptions(updatedExceptions);
    setStandalone(updatedStandalone);
  }

  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          重复会议按可见范围展开。编辑、拖动或删除卡片只影响这一次；新建日程是独立安排。修改上方规则会重建系列并清除本例中的例外。
        </CAlert>
        <CSpace wrap>
          <CSelect
            aria-label="重复频率"
            options={frequencies}
            value={frequency}
            onValueChange={(v) => {
              setFrequency(v === "daily" ? "daily" : "weekly");
              setExceptions([]);
            }}
          />
          <CInputNumber
            aria-label="重复间隔"
            min={1}
            max={12}
            value={interval}
            onValueChange={(v) => {
              setInterval(Number(v) || 1);
              setExceptions([]);
            }}
          />
          <CTag>
            {frequency === "daily" ? "天一次" : "周一次（周一、三、五）"}
          </CTag>
          <CInputNumber
            aria-label="重复次数"
            min={1}
            max={60}
            value={count}
            onValueChange={(v) => {
              setCount(Number(v) || 1);
              setExceptions([]);
            }}
          />
          <CTag>次后结束</CTag>
          <CButton
            disabled={!exceptions.length}
            onClick={() => setExceptions([])}
          >
            恢复全部例外
          </CButton>
        </CSpace>
        <CTag>
          {exceptions.length} 条本次例外 · {standalone.length} 条独立安排
        </CTag>
        <CScheduler
          value={events}
          onValueChange={save}
          resources={resources}
          defaultDate="2026-09-09"
          defaultMode="week"
          onRangeChange={setRange}
          beforeTransaction={({ changes }) => {
            if (
              changes.some(
                (change) =>
                  originals.has(change.event.id) &&
                  change.type !== "remove" &&
                  change.event.start == null,
              )
            )
              throw new SchedulerError(
                "invalid-event",
                "重复实例必须保留排期；取消本次请使用删除",
              );
          }}
          renderEvent={(event) => (
            <>
              {event.title}{" "}
              {originals.has(event.id) && <CTag size="sm">重复 · 仅本次</CTag>}
            </>
          )}
        />
      </CSpace>
    </CConfigProvider>
  );
}
