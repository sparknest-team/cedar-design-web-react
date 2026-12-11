import { useRef, useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import {
  cloneSchedulerEvent, expandSchedulerRecurrences, getSchedulerRange, schedulerDate,
  setSchedulerRecurrenceException, splitSchedulerRecurrence, type SchedulerEvent, type SchedulerOccurrence,
  type SchedulerRecurrenceException, type SchedulerRecurringEvent,
} from "@cedar-design/ui-react/scheduler/core";

function initialState(): {
  series: SchedulerRecurringEvent[];
  exceptions: SchedulerRecurrenceException[];
} {
  const series: SchedulerRecurringEvent[] = [
    {
      event: {
        id: "team-sync",
        title: "团队同步会",
        start: "2026-09-07T09:00:00",
        end: "2026-09-07T10:00:00",
      },
      rule: { frequency: "weekly", daysOfWeek: [1, 3, 5], count: 9 },
    },
  ];
  const friday = expandSchedulerRecurrences(
    series,
    getSchedulerRange("2026-09-09", "week"),
  )[2];
  return {
    series,
    exceptions: setSchedulerRecurrenceException([], friday, {
      ...friday,
      title: "客户参会",
    }),
  };
}
const scopes = [
  { label: "仅本次", value: "single" },
  { label: "本次及以后", value: "following" },
];
const policies = [
  { label: "保护已有例外", value: "reject" },
  { label: "清除后续例外", value: "discard" },
];

export default function RecurrenceFollowing() {
  const [state, setState] = useState(initialState);
  const [range, setRange] = useState(() => getSchedulerRange("2026-09-09", "week"));
  const [selected, setSelected] = useState<SchedulerOccurrence>();
  const [draft, setDraft] = useState<{ title: string; start?: Date; end?: Date }>();
  const [scope, setScope] = useState<"single" | "following">("single");
  const [policy, setPolicy] = useState<"reject" | "discard">("reject");
  const [reject, setReject] = useState(false);
  const [status, setStatus] = useState("点击日程调整安排");
  const [error, setError] = useState("");
  const baseline = useRef(state);
  const nextId = useRef(0);
  const events = expandSchedulerRecurrences(state.series, range, { exceptions: state.exceptions });

  function openEditor(event: SchedulerEvent) {
    const item = events.find(occurrence => occurrence.id === event.id);
    if (!item) return;
    baseline.current = state;
    setSelected(item);
    setDraft({ title: item.title, start: schedulerDate(item.start!), end: schedulerDate(item.end!) });
    setScope("single");
    setPolicy("reject");
    setError("");
  }
  function reset() {
    setState(initialState());
    setSelected(undefined);
    setReject(false);
    setStatus("点击日程调整安排");
  }
  function save(remove: boolean) {
    if (!selected || !draft) return;
    setError("");
    try {
      if (state !== baseline.current)
        throw new Error("安排已变化，请关闭后重新打开。");
      const replacement = {
        ...cloneSchedulerEvent(selected),
        ...draft,
      };
      let proposal: typeof state;
      let discarded = 0;
      if (scope === "following") {
        const affected = state.exceptions.filter(
          (item) =>
            item.seriesId === selected.seriesId &&
            +schedulerDate(item.originalStart) >=
              +schedulerDate(selected.originalStart),
        );
        if (affected.length && policy === "reject")
          throw new Error(
            `后续有 ${affected.length} 条例外，请选择清除后续例外或仅修改本次。`,
          );
        const result = splitSchedulerRecurrence(
          state.series,
          state.exceptions,
          selected,
          {
            nextEvent: remove
              ? undefined
              : { ...replacement, id: `team-sync-part-${nextId.current + 1}` },
            exceptionPolicy: policy,
          },
        );
        proposal = { series: result.series, exceptions: result.exceptions };
        discarded = result.removedExceptions.length;
      } else
        proposal = {
          series: state.series,
          exceptions: setSchedulerRecurrenceException(
            state.exceptions,
            selected,
            remove ? undefined : replacement,
          ),
        };
      // Save this complete canonical proposal atomically before publishing the projection.
      if (reject) throw new Error("模拟保存失败，原系列和例外均保留。");
      setState(proposal);
      nextId.current++;
      setStatus(`${remove ? "已取消" : "已修改"}${scope === "following" ? "本次及以后" : "本次"}；清除 ${discarded} 条后续例外`);
      setSelected(undefined);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "保存失败");
    }
  }

  return <CConfigProvider locale={cedarZhCN}>
    <CSpace direction="column" block>
      <CAlert>点击会议选择“仅本次”或“本次及以后”。周五预设了一条“客户参会”例外：默认保护它，明确选择清除后才允许拆分。修改日期时需保留原规则的星期。</CAlert>
      <CSpace wrap>
        <CButton onClick={reset}>重置示例</CButton>
        <CCheckbox checked={reject} onValueChange={value => setReject(value === true)}>模拟保存失败</CCheckbox>
        <CTag>{state.series.length} 个系列 · {state.exceptions.length} 条例外</CTag>
      </CSpace>
      <CSpace wrap>{state.series.map(item => <CTag key={item.event.id}>{item.event.title} · {item.rule.count ?? "不限"} 次</CTag>)}</CSpace>
      <CTag>{status}</CTag>
      <CScheduler value={events} defaultDate="2026-09-09" defaultMode="week" readOnly editable={false}
        onRangeChange={setRange} onEventClick={openEditor} />
      <CDialog open={!!selected} onOpenChange={open => { if (!open) setSelected(undefined); }} title="调整重复安排" footer={false}>
        {draft && <CForm layout="vertical" onSubmit={() => save(false)}>
          <CFormItem label="修改范围"><CSelect aria-label="修改范围" value={scope} options={scopes}
            onValueChange={value => { if (value === "single" || value === "following") setScope(value); }} /></CFormItem>
          {scope === "following" && <CFormItem label="后续例外"><CSelect aria-label="后续例外处理" value={policy} options={policies}
            onValueChange={value => { if (value === "discard" || value === "reject") setPolicy(value); }} /></CFormItem>}
          <CFormItem label="会议标题"><CInput aria-label="会议标题" value={draft.title} onValueChange={value => setDraft({ ...draft, title: value ?? "" })} /></CFormItem>
          <CFormItem label="开始时间"><CDate aria-label="会议开始" value={draft.start} showTime valueFormat="Date"
            onValueChange={value => setDraft({ ...draft, start: value instanceof Date ? value : undefined })} /></CFormItem>
          <CFormItem label="结束时间"><CDate aria-label="会议结束" value={draft.end} showTime valueFormat="Date"
            onValueChange={value => setDraft({ ...draft, end: value instanceof Date ? value : undefined })} /></CFormItem>
          {error && <CAlert status="danger">{error}</CAlert>}
          <CSpace wrap>
            <CButton status="primary" onClick={() => save(false)}>保存修改</CButton>
            <CButton onClick={() => save(true)}>取消所选安排</CButton>
            <CButton onClick={() => setSelected(undefined)}>返回</CButton>
          </CSpace>
        </CForm>}
      </CDialog>
    </CSpace>
  </CConfigProvider>;
}
