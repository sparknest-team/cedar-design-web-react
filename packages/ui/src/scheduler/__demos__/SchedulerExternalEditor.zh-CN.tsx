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
    title: "设备例行检查",
    start: "2026-09-09T10:00:00",
    end: "2026-09-09T11:00:00",
  },
];
const card = {
  title: "现场检查",
  duration: 60,
  description: "核对运行参数",
};

export default function SchedulerExternalEditor() {
  const scheduler = useRef<SchedulerInstance>(null);
  const snapshot = useRef<string | undefined>(undefined);
  const saving = useRef(false);
  const [pending, setPending] = useState(false);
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
    if (request || saving.current) return;
    setRequest(next);
    setDraft(cloneSchedulerEvent(next.event));
    setError("");
    snapshot.current = JSON.stringify(
      events.find((e) => e.id === next.event.id),
    );
  }
  async function submit(remove = false) {
    if (!request || !draft || request.readonly || saving.current)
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
  const disabled = !!request?.readonly || pending;
  const errorAlert = error && <CAlert status="danger">{error}</CAlert>;
  return (
    <CConfigProvider locale={cedarZhCN}>
      <p>关闭内置编辑器，统一接收工具栏、日期格、卡片拖入及已有日程请求，使用独立 Dialog。取消不写入，保存失败保留表单。</p>
      <CCheckbox checked={reject} onValueChange={value => setReject(value === true)}>下一次模拟接口提交失败</CCheckbox>
      <CScheduler ref={scheduler} value={events} onValueChange={setEvents} editable={false}
        defaultDate="2026-09-09" defaultMode="day" onEditorRequest={activate}
        beforeChange={() => {
          if (reject) {
            setReject(false);
            throw new Error("模拟接口提交失败，请保留草稿直接重试");
          }
          return true;
        }}
        onChangeError={cause => setError(cause instanceof Error ? cause.message : "保存失败")}
        renderSidebarExtra={({ startDrag, cancelDrag, disabled }) => (
          <CButton draggable={!disabled} disabled={disabled}
            onDragStart={event => startDrag(card, event)} onDragEnd={cancelDrag}>拖入：现场检查 · 60 分钟</CButton>
        )} />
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
                  style={{ width: "100%" }}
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
                  style={{ width: "100%" }}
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
