import type { PopoverPlacement } from "@cedar-design/ui-react/popover";
import { useLayoutEffect, useRef, useState } from "react";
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
function timeRange(event: SchedulerEvent) {
  return event.start == null
    ? "Unscheduled"
    : schedulerDate(event.start).toLocaleString("en-US") +
        " — " +
        schedulerDate(event.end!).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        });
}
export default function SchedulerEventPopover() {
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
  const clickTarget = useRef<HTMLElement | null>(null);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  function dismiss() {
    if (saving.current) return;
    setRequest(undefined);
    setDraft(undefined);
    setError("");
    setAnchor(null);
  }
  function activate(next: SchedulerEditorRequest) {
    if (saving.current) return;
    setRequest(next);
    setDraft(cloneSchedulerEvent(next.event));
    setError("");
    snapshot.current = JSON.stringify(
      events.find((e) => e.id === next.event.id),
    );
    setAnchor(
      next.source === "cell" || next.source === "event"
        ? clickTarget.current
        : null,
    );
    clickTarget.current = null;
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
        setAnchor(null);
      } else
        setError(
          (message) => message || "Save canceled or unavailable. Try again.",
        );
    } finally {
      saving.current = false;
      setPending(false);
    }
  }
  const [content, setContent] = useState<HTMLDivElement | null>(null);
  const [placement, setPlacement] = useState<PopoverPlacement>("right-start");
  useLayoutEffect(() => {
    const view = anchor?.ownerDocument.defaultView;
    const panel = content?.closest<HTMLElement>(".c-trigger__popup");
    if (!anchor || !panel || !view) return;
    function measure() {
      if (!anchor || !panel || !view) return;
      const card = anchor.getBoundingClientRect();
      const viewport = view.visualViewport;
      const top = (viewport?.offsetTop ?? 0) + 8;
      const left = (viewport?.offsetLeft ?? 0) + 8;
      const right = left + (viewport?.width ?? view.innerWidth) - 16;
      const bottom = top + (viewport?.height ?? view.innerHeight) - 16;
      const height = panel.offsetHeight;
      const side =
        card.right + 10 + panel.offsetWidth <= right
          ? "right"
          : card.left - 10 - panel.offsetWidth >= left
            ? "left"
            : undefined;
      if (side) {
        const overflow = (y: number) =>
          Math.max(0, top - y) + Math.max(0, y + height - bottom);
        setPlacement(
          overflow(card.top) <= overflow(card.bottom - height)
            ? `${side}-start`
            : `${side}-end`,
        );
      } else {
        setPlacement(
          bottom - card.bottom >= height + 10 ||
            bottom - card.bottom >= card.top - top
            ? "bottom-start"
            : "top-start",
        );
      }
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(anchor);
    observer.observe(panel);
    view.addEventListener("scroll", measure, true);
    view.addEventListener("resize", measure);
    view.visualViewport?.addEventListener("resize", measure);
    view.visualViewport?.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      view.removeEventListener("scroll", measure, true);
      view.removeEventListener("resize", measure);
      view.visualViewport?.removeEventListener("resize", measure);
      view.visualViewport?.removeEventListener("scroll", measure);
    };
  }, [anchor, content]);
  const disabled = !!request?.readonly || readOnly || pending;
  const errorAlert = error && <CAlert status="danger">{error}</CAlert>;
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CAlert>
        Click an event or empty cell to open Popover, Choose Advanced edit for
        the full editor. Add on the toolbar opens it directly. Save through
        Scheduler validation. Cancel keeps the existing event.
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
      <div
        onClickCapture={(e) => {
          clickTarget.current = (e.target as Element).closest<HTMLElement>(
            ".c-scheduler__event,[data-scheduler-date]",
          );
        }}
      >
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
          renderEvent={(event) => <span>{event.title}</span>}
          onRangeChange={() => {
            if (anchor) dismiss();
          }}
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
      {anchor && draft && request && (
        <CPopover
          open
          reference={anchor}
          placement={placement}
          autoFitPosition={false}
          trigger={[]}
          showArrow={false}
          popupOffset={10}
          popupStyle={{
            width: 360,
            maxWidth: "calc(100vw - 16px)",
            maxHeight: "calc(100vh - 16px)",
            overflow: "auto",
            overflowWrap: "anywhere",
            boxSizing: "border-box",
          }}
          onClickOutside={dismiss}
          onOpenChange={(open) => {
            if (!open) dismiss();
          }}
          title={request.action === "create" ? "New event" : draft.title}
          content={
            <div ref={setContent}>
              {request.action === "create" ? (
                <CForm layout="vertical" onSubmit={() => void submit()}>
                  {errorAlert}
                  <CFormItem label="Task name">
                    <CInput
                      value={draft.title}
                      onValueChange={(v) =>
                        setDraft({ ...draft, title: String(v ?? "") })
                      }
                      disabled={disabled}
                    />
                  </CFormItem>
                  <p>{timeRange(draft)}</p>
                  <CSpace>
                    <CButton disabled={pending} onClick={() => setAnchor(null)}>
                      Advanced edit
                    </CButton>
                    <CButton disabled={pending} onClick={dismiss}>
                      Cancel creation
                    </CButton>
                    <CButton
                      htmlType="submit"
                      status="primary"
                      loading={pending}
                      disabled={readOnly}
                    >
                      Create event
                    </CButton>
                  </CSpace>
                </CForm>
              ) : (
                <CSpace direction="column" block>
                  <CTag>{disabled ? "Read-only event" : "Scheduled"}</CTag>
                  <span>{timeRange(draft)}</span>
                  <span>{draft.description || "No instructions yet"}</span>
                  <span>Station: Shanghai · Owner: Xia Lin</span>
                  <CSpace>
                    <CButton status="primary" onClick={() => setAnchor(null)}>
                      {disabled ? "View full details" : "Advanced edit"}
                    </CButton>
                    <CButton onClick={dismiss}>Close summary</CButton>
                  </CSpace>
                </CSpace>
              )}
            </div>
          }
        />
      )}
      <CDialog
        open={!!request && !anchor}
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
                    setDraft({
                      ...draft,
                      start: v instanceof Date ? v : undefined,
                    })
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
                    setDraft({
                      ...draft,
                      end: v instanceof Date ? v : undefined,
                    })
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
