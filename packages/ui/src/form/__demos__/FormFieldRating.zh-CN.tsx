import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "click", label: "单击编辑" },
  { value: "dblclick", label: "双击编辑" },
];

type Model = { progress: SliderModelValue; score: number | null };

export default function FormFieldRating() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ progress: 40, score: 4 });

  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="进度和评分">
        <CForm.Item layout="vertical" label="字段展示方式">
          <CRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="progress" label="进度">
            <CSlider value={model.progress} onValueChange={progress => setModel(previous => ({ ...previous, progress }))}/>
          </CForm.Item>
          <CForm.Item field="score" label="评分">
            <CRate value={model.score} onValueChange={score => setModel(previous => ({ ...previous, score }))}/>
          </CForm.Item>
        </CForm>
        <pre aria-label="当前模型">{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
