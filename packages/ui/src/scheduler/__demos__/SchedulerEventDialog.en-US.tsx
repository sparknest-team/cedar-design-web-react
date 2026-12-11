import { useRef, useState } from "react";
import type {
  SchedulerEditorRequest,
  SchedulerInstance,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
import {
  cloneSchedulerEvent,
  schedulerDate,
} from "@cedar-design/ui-react/scheduler/core";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const initialEvents: SchedulerEvent[] = [
  {
    id: "inspection",
    title: "Station inspection",
    start: "2026-09-22T09:00:00",
    end: "2026-09-22T12:00:00",
    description:
      "Check station parameters, record equipment status and arrange a follow-up.",
  },
  {
    id: "maintenance",
    title: "Equipment maintenance",
    start: "2026-09-22T09:30:00",
    end: "2026-09-22T11:30:00",
    description:
      "Review the maintenance ticket and confirm downtime with the staff on duty.",
  },
  {
    id: "training",
    title: "Staff training",
    start: "2026-09-22T10:00:00",
    end: "2026-09-22T12:30:00",
    description: "Training overlaps the site inspection. Check staffing.",
  },
];

export default function SchedulerEventDialog() {
  const scheduler = useRef<SchedulerInstance>(null);
  const snapshot = useRef<string | undefined>(undefined);
  const saving = useRef(false);
  const [pending, setPending] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [reject, setReject] = useState(false);
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [request, setRequest] = useState<SchedulerEditorRequest>();
  const [draft, setDraft] = useState<SchedulerEvent>();
  const [error, setError] = useState("");

  function dismiss() {
    if (saving.current) return;
    setRequest(undefined);
    setDraft(undefined);
    setError("");
  }
  function activate(next: SchedulerEditorRequest) {
    if (saving.current) return;
    setRequest(next);
    setDraft(cloneSchedulerEvent(next.event));
    setError("");
    snapshot.current = JSON.stringify(
      events.find((e) => e.id === next.event.id),
    );
  }
  async function submit(remove = false) {
    if (!request || !draft || request.readonly || readOnly || saving.current)
      return;
    if (
      draft.id !== request.event.id ||
      snapshot.current !== JSON.stringify(events.find((e) => e.id === draft.id))
    ) {
      setError("The original event changed. Close and reopen.");
      return;
    }
    saving.current = true;
    setPending(true);
    setError("");
    try {
      const success = await scheduler.current?.change({
        type: remove
          ? "remove"
          : request.action === "create"
            ? "create"
            : "update",
        event: cloneSchedulerEvent(draft),
      });
      if (success) {
        setRequest(undefined);
        setDraft(undefined);
      } else
        setError(
          (message) => message || "Save canceled or unavailable. Try again.",
        );
    } finally {
      saving.current = false;
      setPending(false);
    }
  }
  const disabled = !!request?.readonly || readOnly || pending;
  const errorAlert = error && <CAlert status="danger">{error}</CAlert>;
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CAlert>
        Click a stacked event once to open its editor. Save through Scheduler
        validation. Cancel keeps the existing event.
      </CAlert>
      <CCheckbox
        checked={readOnly}
        onValueChange={(v) => {
          setReadOnly(v === true);
          dismiss();
        }}
      >
        Read-only view
      </CCheckbox>
      <CCheckbox checked={reject} onValueChange={(v) => setReject(v === true)}>
        Simulate API save failure
      </CCheckbox>
      <div>
        <CScheduler
          ref={scheduler}
          value={events}
          onValueChange={setEvents}
          editable={false}
          readOnly={readOnly}
          defaultDate="2026-09-22"
          defaultMode="week"
          modes={["week"]}
          eventLayout="stack"
          showSidebar={false}
          onEditorRequest={activate}

          previewEvent={request?.action === "create" ? draft : undefined}
          beforeChange={() => {
            if (reject)
              throw new Error(
                "Simulated save failed. Disable the failure switch and retry.",
              );
            return true;
          }}
          onChangeError={(cause) =>
            setError(cause instanceof Error ? cause.message : "Save failed")
          }
        />
      </div>

      <CDialog
        open={!!request}
        title={
          request?.action === "create" ? "Create window" : "Details window"
        }
        footer={false}
        closable={!pending}
        overlayClosable={!pending}
        escToClose={!pending}
        onOpenChange={(open) => {
          if (!open) dismiss();
        }}
        unmountOnClose
      >
        {draft && request && (
          <>
            <p>
              Request source: {request.source}; Application pages can handle the
              same request.
            </p>
            {errorAlert}
            <CForm layout="vertical" onSubmit={() => void submit()}>
              <CFormItem label="Task name">
                <CInput
                  value={draft.title}
                  onValueChange={(v) =>
                    setDraft({ ...draft, title: String(v ?? "") })
                  }
                  disabled={disabled}
                />
              </CFormItem>
              <CFormItem label="Start">
                <CDate
                  value={
                    draft.start == null ? undefined : schedulerDate(draft.start)
                  }
                  valueFormat="Date"
                  showTime={!draft.allDay}
                  disabled={disabled}
                  onValueChange={(v) =>
                    setDraft({ ...draft, start: v instanceof Date ? v : undefined })
                  }
                />
              </CFormItem>
              <CFormItem label="End (exclusive)">
                <CDate
                  value={
                    draft.end == null ? undefined : schedulerDate(draft.end)
                  }
                  valueFormat="Date"
                  showTime={!draft.allDay}
                  disabled={disabled}
                  onValueChange={(v) =>
                    setDraft({ ...draft, end: v instanceof Date ? v : undefined })
                  }
                />
              </CFormItem>
              <CFormItem label="Work instructions">
                <CTextarea
                  value={draft.description ?? ""}
                  onValueChange={(v) =>
                    setDraft({ ...draft, description: String(v ?? "") })
                  }
                  disabled={disabled}
                />
              </CFormItem>
              <CSpace>
                <CButton onClick={dismiss} disabled={pending}>
                  Cancel
                </CButton>
                {request.action === "edit" && !request.readonly && (
                  <CButton
                    status="danger"
                    disabled={pending}
                    onClick={() => void submit(true)}
                  >
                    Remove
                  </CButton>
                )}
                {!request.readonly && (
                  <CButton status="primary" htmlType="submit" loading={pending}>
                    Confirm save
                  </CButton>
                )}
              </CSpace>
            </CForm>
          </>
        )}
      </CDialog>
    </CConfigProvider>
  );
}
