"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { useRef, useState } from "react";
import { ResourceSelect, type RemoteResourceOptions } from "./ResourceSelect";
import { Alert } from "../alert";
import { Button } from "../button";
import { Drawer } from "../drawer";
import { SchedulerError, cloneSchedulerEvent, schedulerDate, schedulerDateKey, validateSchedulerEvent, setSchedulerResourceDimension, type SchedulerResourceDimension, type SchedulerDate, type SchedulerEvent, type SchedulerResource } from "./core";
import type { SchedulerMessages } from "./locale";
import type { SchedulerProps, SchedulerEditorRequest, SchedulerEditorControls } from "./props";

interface EditorProps {
  request: SchedulerEditorRequest;
  remote?: RemoteResourceOptions;
  resources: readonly SchedulerResource[];
  resourceDimensions: readonly SchedulerResourceDimension[];
  showAssignmentDetails?: boolean;
  locked?: boolean;
  pending?: boolean;
  messages: SchedulerMessages;
  error?: SchedulerError;
  renderEditor?: SchedulerProps["renderEditor"];
  onClose(): void;
  onCommit(event: SchedulerEvent, remove?: boolean): void;
  onDuplicate(): void;
}

function CustomEditorContent({ render, controls }: {
  render: NonNullable<SchedulerProps["renderEditor"]>;
  controls: SchedulerEditorControls;
}) {
  return render(controls);
}

function inputDate(value: SchedulerDate | undefined, allDay: boolean) {
  if (value == null) return "";
  const date = schedulerDate(value);
  if (!Number.isFinite(+date)) return "";
  const day = schedulerDateKey(date);
  if (allDay) return day;
  const clock = [date.getHours(), date.getMinutes(), date.getSeconds()].map(part => String(part).padStart(2, "0")).join(":");
  return day + "T" + clock + "." + String(date.getMilliseconds()).padStart(3, "0");
}

export function SchedulerEditor({ renderEditor, request, remote, resources, resourceDimensions, locked, pending, showAssignmentDetails, messages, error, onClose, onCommit, onDuplicate }: EditorProps) {
  const [draft, setDraft] = useState(() => cloneSchedulerEvent(request.event));
  const [scheduled, setScheduled] = useState(draft.start != null);
  const [invalid, setInvalid] = useState(false);
  const [draftRequest, setDraftRequest] = useState(request);
  if (draftRequest !== request) {
    setDraftRequest(request);
    setDraft(cloneSchedulerEvent(request.event));
    setScheduled(request.event.start != null);
    setInvalid(false);
  }
  const readOnly = locked || request.readonly;
  const blocked = readOnly || pending;
  const liveEditor = useRef<({ request: SchedulerEditorRequest } &
    Pick<SchedulerEditorControls, "save" | "remove" | "duplicate" | "close">) | null>(null);
  useLayoutEffect(() => {
    liveEditor.current = {
      request, save,
      close: () => { if (!pending) onClose(); },
      remove: () => { if (!blocked && request.action === "edit") onCommit(request.event, true); },
      duplicate: () => { if (!blocked && request.action === "edit") onDuplicate(); },
    };
    return () => { liveEditor.current = null; };
  });
  function activeEditor() {
    return liveEditor.current?.request === request ? liveEditor.current : null;
  }
  const allDay = !!draft.allDay && !draft.milestone;
  const ids = draft.resourceIds ?? [];
  const available = new Map(resources.map(resource => [resource.id, resource]));
  const dimensions = new Set(resourceDimensions.map(dimension => dimension.id));
  const otherIds = ids.filter(id => !dimensions.has(available.get(id)?.dimensionId ?? ""));
  function update(patch: Partial<SchedulerEvent>) {
    setDraft(current => ({ ...current, ...patch }));
    setInvalid(false);
  }
  function save(customEvent?: SchedulerEvent) {
    if (blocked) return;
    let event: SchedulerEvent;
    try {
      event = cloneSchedulerEvent(customEvent ?? draft);
      if (event.id !== request.event.id) throw new RangeError();
      event.title = event.title.trim() || messages.untitled;
      function serialize(value: SchedulerDate | undefined) {
        if (!scheduled) return undefined;
        if (value == null) throw new RangeError();
        const date = schedulerDate(value);
        if (!Number.isFinite(+date)) throw new RangeError();
        return allDay ? schedulerDateKey(date) : date.toISOString();
      }
      if (!renderEditor && !customEvent) {
        event.allDay = scheduled && allDay;
        event.start = serialize(draft.start);
        event.end = event.milestone ? event.start : serialize(draft.end);
      }
      validateSchedulerEvent(event);
    } catch {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    onCommit(event);
  }
  function dateField(field: "start" | "end") {
    return <label>{messages[field]}<input type={allDay ? "date" : "datetime-local"} step={allDay ? undefined : "any"}
      value={inputDate(draft[field], allDay)} disabled={blocked}
      onChange={e => update({ [field]: e.target.value || undefined })} /></label>;
  }
  const editorError = invalid ? new SchedulerError("invalid-event", messages.noTitle) : error;
  const errorMessage = invalid ? messages.noTitle : error && messages.errors[error.code];
  return <Drawer open width="var(--c-scheduler-editor-width)" title={request.action === "edit" ? messages.edit : messages.newEvent}
    closeButtonAriaLabel={messages.cancel} footer={false} closable={!pending} escToClose={!pending} overlayClosable={!pending}
    onOpenChange={open => { if (!open && !pending) onClose(); }}>
    {error && !renderEditor && <Alert className="c-scheduler__editor-error" role="alert" status="danger">{messages.errors[error.code]}</Alert>}
    {renderEditor ? <CustomEditorContent render={renderEditor} controls={{
      action: request.action, event: draft, error: editorError, errorMessage, readonly: !!readOnly, pending: !!pending,
      save: event => activeEditor()?.save(event),
      close: () => activeEditor()?.close(),
      remove: () => activeEditor()?.remove(),
      duplicate: () => activeEditor()?.duplicate(),
    }} /> : <form className="c-scheduler__editor-form" onSubmit={e => { e.preventDefault(); save(); }}>
      <label>{messages.titleLabel}<input value={draft.title} disabled={blocked} placeholder={messages.untitled}
        onChange={e => update({ title: e.target.value })} /></label>
      <label>{messages.description}<textarea value={draft.description ?? ""} disabled={blocked}
        onChange={e => update({ description: e.target.value })} /></label>
      {resourceDimensions.map(dimension => <ResourceSelect remote={remote} dimensionId={dimension.id} key={dimension.id} label={dimension.label} disabled={blocked}
        resources={resources.filter(resource => resource.dimensionId === dimension.id)}
        value={ids.filter(id => available.get(id)?.dimensionId === dimension.id)}
        onChange={next => update({ resourceIds: setSchedulerResourceDimension(ids, dimension.id, next, resources) })} />)}
      {!resourceDimensions.length && (!!remote || !!resources.length || !!ids.length) && <ResourceSelect remote={remote} label={messages.resources}
        resources={resources} value={ids} disabled={blocked} onChange={next => update({ resourceIds: next })} />}
      {!!resourceDimensions.length && otherIds.length > 0 && <ResourceSelect remote={remote} excludeDimensions={[...dimensions]} label={messages.otherResources} disabled={blocked}
        resources={resources.filter(resource => !dimensions.has(resource.dimensionId ?? ""))} value={otherIds}
        onChange={next => update({ resourceIds: [...ids.filter(id => !otherIds.includes(id)), ...next] })} />}
      {showAssignmentDetails && ids.map(id => {
        const details = draft.resourceDetails?.[id];
        function setDetails(patch: { units?: number; role?: string }) {
          update({ resourceDetails: { ...draft.resourceDetails, [id]: { ...details, ...patch } } });
        }
        return <fieldset key={id} disabled={blocked}><legend>{available.get(id)?.label ?? id}</legend>
          <label>{messages.assignmentUnits}<input type="number" min="0" step="0.5" value={details?.units ?? 1}
            onChange={e => { const units = e.target.valueAsNumber; if (Number.isFinite(units) && units >= 0) setDetails({ units }); }} /></label>
          <label>{messages.assignmentRole}<input value={details?.role ?? ""} onChange={e => setDetails({ role: e.target.value })} /></label>
        </fieldset>;
      })}
      <label><input type="checkbox" checked={!!draft.milestone} disabled={blocked} onChange={e => update({ milestone: e.target.checked })} />{messages.milestone}</label>
      <label><input type="checkbox" checked={scheduled} disabled={blocked} onChange={e => { setScheduled(e.target.checked); setInvalid(false); }} />{messages.scheduled}</label>
      {scheduled && <>
        <label><input type="checkbox" checked={allDay} disabled={blocked || !!draft.milestone} onChange={e => update({ allDay: e.target.checked })} />{messages.allDay}</label>
        {dateField("start")}
        {!draft.milestone && dateField("end")}
      </>}
      {invalid && <Alert className="c-scheduler__editor-error" role="alert" status="danger">{messages.noTitle}</Alert>}
      <div className="c-scheduler__editor-actions">
        {!readOnly && request.action === "edit" && <>
          <Button disabled={pending} onClick={onDuplicate}>{messages.duplicate}</Button>
          <Button status="danger" variant="text" disabled={pending} onClick={() => onCommit(request.event, true)}>{messages.remove}</Button>
        </>}
        <Button disabled={pending} onClick={onClose}>{messages.cancel}</Button>
        {!readOnly && <Button status="primary" htmlType="submit" loading={pending} disabled={pending}>{pending ? messages.pending : messages.save}</Button>}
      </div>
    </form>}
  </Drawer>;
}
