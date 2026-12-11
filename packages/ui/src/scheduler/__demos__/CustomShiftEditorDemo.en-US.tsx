import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { SchedulerEditorControls, SchedulerBeforeChange } from "@cedar-design/ui-react/scheduler";
import { schedulerDate, type SchedulerEvent } from "@cedar-design/ui-react/scheduler/core";

const initialEvents: SchedulerEvent[] = [
  {
    id: 'plan',
    title: 'Delivery acceptance',
    start: '2026-09-09T09:00:00',
    end: '2026-09-09T10:00:00',
    description: 'Confirm acceptance checklist',
  },
];

function PlanForm({ action, event, errorMessage, pending, readonly, save, close, remove }: SchedulerEditorControls) {
  const [draft, setDraft] = useState(event);
  const disabled = readonly || pending;
  return <>
    <h3 style={{ fontSize: "1.35rem", lineHeight: 1.25, fontWeight: 600 }}>{action === "create" ? "Add work plan" : "Edit work plan"}</h3>
    {errorMessage && <CAlert status="danger">{errorMessage}</CAlert>}
    <CForm layout="vertical" onSubmit={() => save(draft)}>
      <CFormItem label="Plan title">
        <CInput value={draft.title} disabled={disabled} onValueChange={title => setDraft({ ...draft, title: title ?? "" })} />
      </CFormItem>
      <CFormItem label="Start time">
        <CDate style={{ width: "100%" }} value={draft.start == null ? undefined : schedulerDate(draft.start)} showTime={!draft.allDay}
          valueFormat="Date" disabled={disabled} onValueChange={start => setDraft({ ...draft, start: start instanceof Date ? start : undefined })} />
      </CFormItem>
      <CFormItem label="End time (exclusive)">
        <CDate style={{ width: "100%" }} value={draft.end == null ? undefined : schedulerDate(draft.end)} showTime={!draft.allDay}
          valueFormat="Date" disabled={disabled} onValueChange={end => setDraft({ ...draft, end: end instanceof Date ? end : undefined })} />
      </CFormItem>
      <CFormItem label="Acceptance notes">
        <CTextarea value={draft.description} disabled={disabled}
          onValueChange={description => setDraft({ ...draft, description: description ?? "" })} />
      </CFormItem>
      <CSpace>
        <CButton disabled={pending} onClick={close}>Cancel</CButton>
        {action === "edit" && !readonly && <CButton status="danger" disabled={pending} onClick={remove}>Remove</CButton>}
        {!readonly && <CButton htmlType="submit" status="primary" loading={pending}>Save plan</CButton>}
      </CSpace>
    </CForm>
  </>;
}
export default function CustomShiftEditor() {
  const [events, setEvents] = useState(initialEvents);
  const [reject, setReject] = useState(false);
  const beforeChange: SchedulerBeforeChange = async () => {
    if (reject) throw new Error("Simulate API rejection");
    return true;
  };
  return <CConfigProvider locale={cedarEnUS}>
    <CCheckbox checked={reject} onValueChange={value => setReject(value === true)}>Simulate rejected save</CCheckbox>
    <p>Keep the built-in drawer and replace its form to see newly created/Edit identifier and review validation or API errors.</p>
    <CScheduler value={events} onValueChange={setEvents} defaultDate="2026-09-09" defaultMode="day"
      beforeChange={beforeChange} renderEditor={controls => <PlanForm key={controls.event.id} {...controls} />} />
  </CConfigProvider>;
}
