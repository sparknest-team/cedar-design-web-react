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
  title: "Equipment inspection",
  department: "design",
  date: undefined,
  time: undefined,
});

const departments = [
  { value: "dev", label: "Engineering" },
  { value: "design", label: "Design" },
  { value: "ops", label: "Operations department" },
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
      <p>Desktop fields open the panel in place. Select an item to see the submitted model.</p>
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
        <CFormItem label="Task name" field="title">
          <CInput
            value={model.title}
            editMode="direct"
            placeholder="Enter task name"
            onValueChange={title => setModel(previous => ({ ...previous, title: title ?? "" }))}
          />
        </CFormItem>
        <CFormItem label="Responsible department" field="department">
          <CSelect
            value={model.department}
            options={departments}
            editMode="direct"
            placeholder="Select department"
            onValueChange={department =>
              setModel(previous => ({ ...previous, department: typeof department === "string" ? department : "" }))
            }
          />
        </CFormItem>
        <CFormItem label="Execution date" field="date">
          <CDate
            value={model.date}
            editMode="direct"
            placeholder="Select date"
            onValueChange={date => setModel(previous => ({ ...previous, date }))}
          />
        </CFormItem>
        <CFormItem label="Execution time" field="time">
          <CTime
            value={model.time}
            editMode="direct"
            placeholder="Select time"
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
        <strong>Submitted model</strong>
        <output
          aria-label="Submitted model"
          role="status"
          style={{ display: "block", marginTop: 8, overflowWrap: "anywhere", fontSize: 12 }}
        >
          {committed}
        </output>
      </div>
      <CButton onClick={() => setModel(initialModel())}>Reset this example</CButton>
    </CSpace>
  );
}
