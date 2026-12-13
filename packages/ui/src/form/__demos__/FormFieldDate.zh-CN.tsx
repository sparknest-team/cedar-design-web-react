import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "click", label: "单击编辑" },
  { value: "dblclick", label: "双击编辑" },
];

type Model = {
  day: CalendarSelection;
  days: CalendarSelection;
  dateTime: CalendarSelection;
  dateTimes: CalendarSelection;
};

export default function FormFieldDate() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({
    day: "2026-10-19",
    days: ["2026-10-19", "2026-10-22"],
    dateTime: "2026-10-20 09:30:00",
    dateTimes: ["2026-10-20 09:30:00", "2026-10-22 18:00:00"],
  });

  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="日期字段">
        <CForm.Item layout="vertical" label="字段展示方式">
          <CRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="day" label="日期">
            <CDate value={model.day} valueFormat="YYYY-MM-DD"
              onValueChange={day => setModel(previous => ({ ...previous, day }))}/>
          </CForm.Item>
          <CForm.Item field="days" label="日期范围">
            <CDateRange value={model.days} valueFormat="YYYY-MM-DD"
              onValueChange={days => setModel(previous => ({ ...previous, days }))}/>
          </CForm.Item>
          <CForm.Item field="dateTime" label="日期时间">
            <CDate value={model.dateTime} showTime valueFormat="YYYY-MM-DD HH:mm:ss"
              onValueChange={dateTime => setModel(previous => ({ ...previous, dateTime }))}/>
          </CForm.Item>
          <CForm.Item field="dateTimes" label="日期时间范围">
            <CDateRange value={model.dateTimes} showTime valueFormat="YYYY-MM-DD HH:mm:ss"
              onValueChange={dateTimes => setModel(previous => ({ ...previous, dateTimes }))}/>
          </CForm.Item>
        </CForm>
        <pre>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
