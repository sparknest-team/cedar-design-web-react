import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { TimeModelValue } from "@cedar-design/ui-react/time";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "click", label: "Click to edit" },
  { value: "dblclick", label: "Double-click to edit" },
];

type Model = {
  time: TimeModelValue;
  times: TimeRangeModelValue;
};

export default function FormFieldTime() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ time: "09:30", times: ["09:30", "18:00"] });

  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Time fields">
        <CForm.Item layout="vertical" label="Field presentation">
          <CRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="time" label="Time">
            <CTime value={model.time} format="HH:mm" inputEditable
              onValueChange={time => setModel(previous => ({ ...previous, time }))}/>
          </CForm.Item>
          <CForm.Item field="times" label="Time range">
            <CTimeRange value={model.times} format="HH:mm" inputEditable
              onValueChange={times => setModel(previous => ({ ...previous, times }))}/>
          </CForm.Item>
        </CForm>
        <pre>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
