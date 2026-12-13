import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { UploadFileItem } from "@cedar-design/ui-react/upload";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "click", label: "单击编辑" },
  { value: "dblclick", label: "双击编辑" },
];

type Model = { attachments: UploadFileItem[] };

export default function FormFieldUpload() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ attachments: [] });

  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="附件字段">
        <CForm.Item layout="vertical" label="字段展示方式">
          <CRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="attachments" label="附件">
            <CUpload autoUpload={false} value={model.attachments}
              onValueChange={attachments => setModel(previous => ({ ...previous, attachments }))}/>
          </CForm.Item>
        </CForm>
        <pre aria-label="当前模型">{JSON.stringify({
          attachments: model.attachments.map(({ name, status }) => ({ name, status })),
        }, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
