import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "click", label: "Click to edit" },
  { value: "dblclick", label: "Double-click to edit" },
];

type Model = { progress: SliderModelValue; score: number | null };

export default function FormFieldRating() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ progress: 40, score: 4 });

  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Progress and rating fields">
        <CForm.Item layout="vertical" label="Field presentation">
          <CRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="progress" label="Progress">
            <CSlider value={model.progress} onValueChange={progress => setModel(previous => ({ ...previous, progress }))}/>
          </CForm.Item>
          <CForm.Item field="score" label="Rating">
            <CRate value={model.score} onValueChange={score => setModel(previous => ({ ...previous, score }))}/>
          </CForm.Item>
        </CForm>
        <pre aria-label="Current model">{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
