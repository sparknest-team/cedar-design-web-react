import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { TimeModelValue } from "@cedar-design/ui-react/time";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "click", label: "单击编辑" },
  { value: "dblclick", label: "双击编辑" },
];

type Model = {
  time: TimeModelValue;
  times: TimeRangeModelValue;
};

export default function FormFieldTime() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ time: "09:30", times: ["09:30", "18:00"] });

  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="时间字段">
        <CForm.Item layout="vertical" label="字段展示方式">
          <CRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="time" label="时间">
            <CTime value={model.time} format="HH:mm" inputEditable
              onValueChange={time => setModel(previous => ({ ...previous, time }))}/>
          </CForm.Item>
          <CForm.Item field="times" label="时间范围">
            <CTimeRange value={model.times} format="HH:mm" inputEditable
              onValueChange={times => setModel(previous => ({ ...previous, times }))}/>
          </CForm.Item>
        </CForm>
        <pre>{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
