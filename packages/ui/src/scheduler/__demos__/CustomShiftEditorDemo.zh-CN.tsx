import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { SchedulerEditorControls, SchedulerBeforeChange } from "@cedar-design/ui-react/scheduler";
import { schedulerDate, type SchedulerEvent } from "@cedar-design/ui-react/scheduler/core";

const initialEvents: SchedulerEvent[] = [
  {
    id: "plan",
    title: "交付验收",
    start: "2026-09-09T09:00:00",
    end: "2026-09-09T10:00:00",
    description: "确认验收清单",
  },
];

function PlanForm({ action, event, errorMessage, pending, readonly, save, close, remove }: SchedulerEditorControls) {
  const [draft, setDraft] = useState(event);
  const disabled = readonly || pending;
  return <>
    <h3 style={{ fontSize: "1.35rem", lineHeight: 1.25, fontWeight: 600 }}>{action === "create" ? "新增工作计划" : "修改工作计划"}</h3>
    {errorMessage && <CAlert status="danger">{errorMessage}</CAlert>}
    <CForm layout="vertical" onSubmit={() => save(draft)}>
      <CFormItem label="计划标题">
        <CInput value={draft.title} disabled={disabled} onValueChange={title => setDraft({ ...draft, title: title ?? "" })} />
      </CFormItem>
      <CFormItem label="开始时间">
        <CDate style={{ width: "100%" }} value={draft.start == null ? undefined : schedulerDate(draft.start)} showTime={!draft.allDay}
          valueFormat="Date" disabled={disabled} onValueChange={start => setDraft({ ...draft, start: start instanceof Date ? start : undefined })} />
      </CFormItem>
      <CFormItem label="结束时间（不含）">
        <CDate style={{ width: "100%" }} value={draft.end == null ? undefined : schedulerDate(draft.end)} showTime={!draft.allDay}
          valueFormat="Date" disabled={disabled} onValueChange={end => setDraft({ ...draft, end: end instanceof Date ? end : undefined })} />
      </CFormItem>
      <CFormItem label="验收说明">
        <CTextarea value={draft.description} disabled={disabled}
          onValueChange={description => setDraft({ ...draft, description: description ?? "" })} />
      </CFormItem>
      <CSpace>
        <CButton disabled={pending} onClick={close}>取消</CButton>
        {action === "edit" && !readonly && <CButton status="danger" disabled={pending} onClick={remove}>删除</CButton>}
        {!readonly && <CButton htmlType="submit" status="primary" loading={pending}>保存计划</CButton>}
      </CSpace>
    </CForm>
  </>;
}
export default function CustomShiftEditor() {
  const [events, setEvents] = useState(initialEvents);
  const [reject, setReject] = useState(false);
  const beforeChange: SchedulerBeforeChange = async () => {
    if (reject) throw new Error("模拟接口拒绝");
    return true;
  };
  return <CConfigProvider locale={cedarZhCN}>
    <CCheckbox checked={reject} onValueChange={value => setReject(value === true)}>模拟接口拒绝保存</CCheckbox>
    <p>保留内置抽屉，替换全部表单内容；可看到新建/编辑标识及校验、接口错误。</p>
    <CScheduler value={events} onValueChange={setEvents} defaultDate="2026-09-09" defaultMode="day"
      beforeChange={beforeChange} renderEditor={controls => <PlanForm key={controls.event.id} {...controls} />} />
  </CConfigProvider>;
}
