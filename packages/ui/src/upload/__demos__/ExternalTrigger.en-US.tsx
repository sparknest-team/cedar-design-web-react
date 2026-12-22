import { useRef, useState } from "react";
import type { UploadFileItem, UploadInstance } from "@cedar-design/ui-react/upload";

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

export default function ExternalTrigger() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles);
  const uploader = useRef<UploadInstance>(null);
  const [position, setPosition] = useState("before");

  return (
    <CSpace direction="column">
      <CForm>
        <CFormItem label="Button position">
          <CRadioGroup
            value={position}
            onValueChange={(next) => setPosition(String(next))}
            aria-label="Button position"
          >
            <CRadio value="before">Before the list</CRadio>
            <CRadio value="after">After the list</CRadio>
          </CRadioGroup>
        </CFormItem>
      </CForm>
      {position === "before" && <CButton onClick={() => void uploader.current?.chooseFile()}>Choose files</CButton>}
      <CUpload
        ref={uploader}
        key="files"
        value={files}
        onValueChange={setFiles}
        listType="picture"
        multiple
        showUploadButton={false}
      />
      {position === "after" && <CButton onClick={() => void uploader.current?.chooseFile()}>Choose files</CButton>}
    </CSpace>
  );
}
