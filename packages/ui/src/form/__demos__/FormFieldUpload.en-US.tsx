import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { UploadFileItem } from "@cedar-design/ui-react/upload";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "click", label: "Click to edit" },
  { value: "dblclick", label: "Double-click to edit" },
];

type Model = { attachments: UploadFileItem[] };

export default function FormFieldUpload() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ attachments: [] });

  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Attachment field">
        <CForm.Item layout="vertical" label="Field presentation">
          <CRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="attachments" label="Attachments">
            <CUpload autoUpload={false} value={model.attachments}
              onValueChange={attachments => setModel(previous => ({ ...previous, attachments }))}/>
          </CForm.Item>
        </CForm>
        <pre aria-label="Current model">{JSON.stringify({
          attachments: model.attachments.map(({ name, status }) => ({ name, status })),
        }, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
