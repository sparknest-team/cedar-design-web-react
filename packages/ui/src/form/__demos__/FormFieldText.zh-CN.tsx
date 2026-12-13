import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { InputNumberValue } from "@cedar-design/ui-react/input-number";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "click", label: "单击编辑" },
  { value: "dblclick", label: "双击编辑" },
];

type Model = {
  name: string | null;
  notes: string | null;
  count: InputNumberValue;
  code: string | null;
};

export default function FormFieldText() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ name: "配送申请",
    notes: "请在工作时间送达。", count: 3, code: "123456" });

  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="文本和数值字段">
        <CForm.Item layout="vertical" label="字段展示方式">
          <CRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="name" label="单行文本">
            <CInput value={model.name} onValueChange={name => setModel(previous => ({ ...previous, name }))}/>
          </CForm.Item>
          <CForm.Item field="notes" label="多行文本">
            <CTextarea value={model.notes} onValueChange={notes => setModel(previous => ({ ...previous, notes }))}/>
          </CForm.Item>
          <CForm.Item field="count" label="数量">
            <CInputNumber min={0} max={100} value={model.count}
              onValueChange={count => setModel(previous => ({ ...previous, count }))}/>
          </CForm.Item>
          <CForm.Item field="code" label="验证码">
            <CVerificationCode aria-label="六位验证码" length={6} value={model.code}
              onValueChange={code => setModel(previous => ({ ...previous, code }))}/>
          </CForm.Item>
        </CForm>
        <pre aria-label="当前模型">{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
