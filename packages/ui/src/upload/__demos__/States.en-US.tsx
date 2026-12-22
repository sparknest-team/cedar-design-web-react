import { useState } from "react";
import type { UploadFileItem } from "@cedar-design/ui-react/upload";

const sampleUrl =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160"><rect width="240" height="160" fill="#e0e7ff"/><circle cx="180" cy="42" r="20" fill="#fbbf24"/><path d="M0 160L80 50L150 140L190 90L240 160Z" fill="#6750a4"/></svg>',
  );

const initialFiles: UploadFileItem[] = [
  {
    uid: "sample-image",
    name: "landscape.svg",
    type: "image/svg+xml",
    url: sampleUrl,
    status: "success",
    percent: 100,
  },
];

export default function States() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles);
  const [state, setState] = useState("editable");

  return (
    <CSpace direction="column">
      <CForm>
        <CFormItem label="State">
          <CRadioGroup value={state} onValueChange={(next) => setState(String(next))} aria-label="State">
            <CRadio value="editable">Editable</CRadio>
            <CRadio value="readonly">Readonly</CRadio>
            <CRadio value="disabled">Disabled</CRadio>
            <CRadio value="reading">Reading</CRadio>
          </CRadioGroup>
        </CFormItem>
      </CForm>
      <CUpload
        value={files}
        onValueChange={setFiles}
        listType="picture"
        accept="image/*"
        multiple
        readOnly={state === "readonly"}
        disabled={state === "disabled"}
        readPretty={state === "reading"}
      />
      <p role="status">Selected files: {files.length}</p>
    </CSpace>
  );
}
