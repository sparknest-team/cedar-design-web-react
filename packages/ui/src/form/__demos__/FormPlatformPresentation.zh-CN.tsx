import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

type DateSelection = string | number | Date | (string | number | Date | null | undefined)[] | null | undefined;

type PlatformModel = {
  title: string;
  department: string;
  date: DateSelection;
  time: TimeModelValue;
};

const initialModel = (): PlatformModel => ({
  title: "设备巡检",
  department: "design",
  date: undefined,
  time: undefined,
});

const departments = [
  { value: "dev", label: "研发部" },
  { value: "design", label: "设计部" },
  { value: "ops", label: "运营部" },
];

export default function FormPlatformPresentation() {
  const [model, setModel] = useState<PlatformModel>(initialModel);

  const committed = JSON.stringify({
    title: model.title,
    department: model.department,
    date: model.date ?? null,
    time: model.time ?? null,
  });

  return (
    <CSpace direction="column" style={{ width: "100%", minWidth: 0 }}>
      <p>桌面字段在当前位置展开面板；选择后观察已提交模型。</p>
      <CForm
        model={model}
        layout="vertical"
        onModelChange={next => setModel({
          title: String(next.title ?? ""),
          department: String(next.department ?? ""),
          date: next.date as DateSelection,
          time: next.time as TimeModelValue,
        })}
      >
        <CFormItem label="任务名称" field="title">
          <CInput
            value={model.title}
            editMode="direct"
            placeholder="输入任务名称"
            onValueChange={title => setModel(previous => ({ ...previous, title: title ?? "" }))}
          />
        </CFormItem>
        <CFormItem label="负责部门" field="department">
          <CSelect
            value={model.department}
            options={departments}
            editMode="direct"
            placeholder="选择部门"
            onValueChange={department =>
              setModel(previous => ({ ...previous, department: typeof department === "string" ? department : "" }))
            }
          />
        </CFormItem>
        <CFormItem label="执行日期" field="date">
          <CDate
            value={model.date}
            editMode="direct"
            placeholder="选择日期"
            onValueChange={date => setModel(previous => ({ ...previous, date }))}
          />
        </CFormItem>
        <CFormItem label="执行时间" field="time">
          <CTime
            value={model.time}
            editMode="direct"
            placeholder="选择时间"
            onValueChange={time => setModel(previous => ({ ...previous, time }))}
          />
        </CFormItem>
      </CForm>
      <div
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 8,
          background: "var(--c-sys-color-surface-muted)",
          color: "var(--c-sys-color-content-primary)",
        }}
      >
        <strong>已提交模型</strong>
        <output
          aria-label="已提交模型"
          role="status"
          style={{ display: "block", marginTop: 8, overflowWrap: "anywhere", fontSize: 12 }}
        >
          {committed}
        </output>
      </div>
      <CButton onClick={() => setModel(initialModel())}>重置本例</CButton>
    </CSpace>
  );
}
