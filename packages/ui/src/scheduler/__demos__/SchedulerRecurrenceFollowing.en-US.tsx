import { useRef, useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import {
  cloneSchedulerEvent, expandSchedulerRecurrences, getSchedulerRange, schedulerDate,
  setSchedulerRecurrenceException, splitSchedulerRecurrence, type SchedulerEvent, type SchedulerOccurrence,
  type SchedulerRecurrenceException, type SchedulerRecurringEvent,
} from "@cedar-design/ui-react/scheduler/core";

function initialState(): {
  series: SchedulerRecurringEvent[]
  exceptions: SchedulerRecurrenceException[]
} {
  const series: SchedulerRecurringEvent[] = [
    {
      event: {
        id: 'team-sync',
        title: 'Team sync',
        start: '2026-09-07T09:00:00',
        end: '2026-09-07T10:00:00',
      },
      rule: { frequency: 'weekly', daysOfWeek: [1, 3, 5], count: 9 },
    },
  ]
  const friday = expandSchedulerRecurrences(series, getSchedulerRange('2026-09-09', 'week'))[2]
  return {
    series,
    exceptions: setSchedulerRecurrenceException([], friday, {
      ...friday,
      title: 'Customer attendance',
    }),
  }
}
const scopes = [
  { label: 'This occurrence', value: 'single' },
  { label: 'This and future occurrences', value: 'following' },
]
const policies = [
  { label: 'Protect existing exceptions', value: 'reject' },
  { label: 'Clear future exceptions', value: 'discard' },
]

export default function RecurrenceFollowing() {
  const [state, setState] = useState(initialState);
  const [range, setRange] = useState(() => getSchedulerRange("2026-09-09", "week"));
  const [selected, setSelected] = useState<SchedulerOccurrence>();
  const [draft, setDraft] = useState<{ title: string; start?: Date; end?: Date }>();
  const [scope, setScope] = useState<"single" | "following">("single");
  const [policy, setPolicy] = useState<"reject" | "discard">("reject");
  const [reject, setReject] = useState(false);
  const [status, setStatus] = useState('Click an event to reschedule');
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
    setStatus('Click an event to reschedule');
  }
  function save(remove: boolean) {
    if (!selected || !draft) return
    setError("")
    try {
      if (state !== baseline.current) throw new Error('Schedule changed. Close and reopen.')
      const replacement = {
        ...cloneSchedulerEvent(selected),
        ...draft,
      }
      let proposal: typeof state
      let discarded = 0
      if (scope === 'following') {
        const affected = state.exceptions.filter(
          (item) =>
            item.seriesId === selected.seriesId &&
            +schedulerDate(item.originalStart) >= +schedulerDate(selected.originalStart),
        )
        if (affected.length && policy === 'reject')
          throw new Error(
            `Upcoming: ${affected.length} exceptions. Clear future exceptions or change only this occurrence.`,
          )
        const result = splitSchedulerRecurrence(state.series, state.exceptions, selected, {
          nextEvent: remove ? undefined : { ...replacement, id: `team-sync-part-${nextId.current + 1}` },
          exceptionPolicy: policy,
        })
        proposal = { series: result.series, exceptions: result.exceptions }
        discarded = result.removedExceptions.length
      } else
        proposal = {
          series: state.series,
          exceptions: setSchedulerRecurrenceException(
            state.exceptions,
            selected,
            remove ? undefined : replacement,
          ),
        }
      // Save this complete canonical proposal atomically before publishing the projection.
      if (reject) throw new Error('Save failed. The original series and exceptions are retained.')
      setState(proposal)
      nextId.current++
      setStatus(`${remove ? 'Canceled' : 'Modified'}${scope === 'following' ? 'This and future occurrences' : 'This occurrence'}; Clear ${discarded} future exceptions`)
      setSelected(undefined)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Save failed')
    }
  }

  return <CConfigProvider locale={cedarEnUS}>
    <CSpace direction="column" block>
      <CAlert>Click a meeting to edit this occurrence or all future occurrences. A Friday customer visit is protected unless you clear exceptions. Keep the original weekday when rescheduling.</CAlert>
      <CSpace wrap>
        <CButton onClick={reset}>Reset values</CButton>
        <CCheckbox checked={reject} onValueChange={value => setReject(value === true)}>Simulate save failure</CCheckbox>
        <CTag>{state.series.length} series · {state.exceptions.length} exceptions</CTag>
      </CSpace>
      <CSpace wrap>{state.series.map(item => <CTag key={item.event.id}>{item.event.title} · {item.rule.count ?? "Any"} times</CTag>)}</CSpace>
      <CTag>{status}</CTag>
      <CScheduler value={events} defaultDate="2026-09-09" defaultMode="week" readOnly editable={false}
        onRangeChange={setRange} onEventClick={openEditor} />
      <CDialog open={!!selected} onOpenChange={open => { if (!open) setSelected(undefined); }} title="Adjust recurrence" footer={false}>
        {draft && <CForm layout="vertical" onSubmit={() => save(false)}>
          <CFormItem label="Change range"><CSelect aria-label="Change range" value={scope} options={scopes}
            onValueChange={value => { if (value === "single" || value === "following") setScope(value); }} /></CFormItem>
          {scope === "following" && <CFormItem label="Future exceptions"><CSelect aria-label="Handle future exceptions" value={policy} options={policies}
            onValueChange={value => { if (value === "discard" || value === "reject") setPolicy(value); }} /></CFormItem>}
          <CFormItem label="Meeting title"><CInput aria-label="Meeting title" value={draft.title} onValueChange={value => setDraft({ ...draft, title: value ?? "" })} /></CFormItem>
          <CFormItem label="Start time"><CDate aria-label="Meeting start" value={draft.start} showTime valueFormat="Date"
            onValueChange={value => setDraft({ ...draft, start: value instanceof Date ? value : undefined })} /></CFormItem>
          <CFormItem label="End time"><CDate aria-label="Meeting end" value={draft.end} showTime valueFormat="Date"
            onValueChange={value => setDraft({ ...draft, end: value instanceof Date ? value : undefined })} /></CFormItem>
          {error && <CAlert status="danger">{error}</CAlert>}
          <CSpace wrap>
            <CButton status="primary" onClick={() => save(false)}>Save changes</CButton>
            <CButton onClick={() => save(true)}>Cancel selected schedule</CButton>
            <CButton onClick={() => setSelected(undefined)}>Back</CButton>
          </CSpace>
        </CForm>}
      </CDialog>
    </CSpace>
  </CConfigProvider>;
}
