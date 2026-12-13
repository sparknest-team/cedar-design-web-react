import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "click", label: "Click to edit" },
  { value: "dblclick", label: "Double-click to edit" },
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
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Date fields">
        <CForm.Item layout="vertical" label="Field presentation">
          <CRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="day" label="Date">
            <CDate value={model.day} valueFormat="YYYY-MM-DD"
              onValueChange={day => setModel(previous => ({ ...previous, day }))}/>
          </CForm.Item>
          <CForm.Item field="days" label="Date range">
            <CDateRange value={model.days} valueFormat="YYYY-MM-DD"
              onValueChange={days => setModel(previous => ({ ...previous, days }))}/>
          </CForm.Item>
          <CForm.Item field="dateTime" label="Date and time">
            <CDate value={model.dateTime} showTime valueFormat="YYYY-MM-DD HH:mm:ss"
              onValueChange={dateTime => setModel(previous => ({ ...previous, dateTime }))}/>
          </CForm.Item>
          <CForm.Item field="dateTimes" label="Date and time range">
            <CDateRange value={model.dateTimes} showTime valueFormat="YYYY-MM-DD HH:mm:ss"
              onValueChange={dateTimes => setModel(previous => ({ ...previous, dateTimes }))}/>
          </CForm.Item>
        </CForm>
        <pre>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
