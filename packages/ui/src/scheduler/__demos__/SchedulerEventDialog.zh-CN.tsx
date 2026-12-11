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
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const initialEvents: SchedulerEvent[] = [
  {
    id: "inspection",
    title: "站点巡检",
    start: "2026-09-22T09:00:00",
    end: "2026-09-22T12:00:00",
    description: "核对站点运行参数，记录设备状态并安排复查。",
  },
  {
    id: "maintenance",
    title: "设备维护",
    start: "2026-09-22T09:30:00",
    end: "2026-09-22T11:30:00",
    description: "检查维护工单，与当班人员确认停机窗口。",
  },
  {
    id: "training",
    title: "人员培训",
    start: "2026-09-22T10:00:00",
    end: "2026-09-22T12:30:00",
    description: "培训与现场巡检部分重叠，请确认人员安排。",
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
      setError("原日程已变化，请关闭并重新打开。");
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
        setError((message) => message || "保存被取消或当前不可提交，请重试。");
    } finally {
      saving.current = false;
      setPending(false);
    }
  }
  const disabled = !!request?.readonly || readOnly || pending;
  const errorAlert = error && <CAlert status="danger">{error}</CAlert>;
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CAlert>
        单击堆叠日程直接打开编辑窗口，无需双击。 保存经过 Scheduler
        校验；取消不修改日程。
      </CAlert>
      <CCheckbox
        checked={readOnly}
        onValueChange={(v) => {
          setReadOnly(v === true);
          dismiss();
        }}
      >
        只读查看
      </CCheckbox>
      <CCheckbox checked={reject} onValueChange={(v) => setReject(v === true)}>
        模拟接口保存失败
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
              throw new Error("模拟接口保存失败，请关闭模拟开关后重试");
            return true;
          }}
          onChangeError={(cause) =>
            setError(cause instanceof Error ? cause.message : "保存失败")
          }
        />
      </div>

      <CDialog
        open={!!request}
        title={request?.action === "create" ? "业务新增窗口" : "业务详情窗口"}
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
            <p>请求来源：{request.source}；业务页面也可接收相同请求。</p>
            {errorAlert}
            <CForm layout="vertical" onSubmit={() => void submit()}>
              <CFormItem label="任务名称">
                <CInput
                  value={draft.title}
                  onValueChange={(v) =>
                    setDraft({ ...draft, title: String(v ?? "") })
                  }
                  disabled={disabled}
                />
              </CFormItem>
              <CFormItem label="开始">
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
              <CFormItem label="结束（不含）">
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
              <CFormItem label="工作说明">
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
                  取消
                </CButton>
                {request.action === "edit" && !request.readonly && (
                  <CButton
                    status="danger"
                    disabled={pending}
                    onClick={() => void submit(true)}
                  >
                    删除
                  </CButton>
                )}
                {!request.readonly && (
                  <CButton status="primary" htmlType="submit" loading={pending}>
                    确认保存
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
