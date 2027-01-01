import { useState } from "react";
import type { UploadFileItem, UploadProps } from "@cedar-design/ui-react/upload";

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

export default function TriggerPosition() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles);
  const [listType, setListType] = useState<NonNullable<UploadProps["listType"]>>("picture");
  const [triggerPosition, setTriggerPosition] = useState<NonNullable<UploadProps["triggerPosition"]>>("after");

  return (
    <CSpace className="upload-trigger-position-demo" direction="column">
      <CForm>
        <CFormItem label="Trigger position">
          <CRadioGroup
            value={triggerPosition}
            onChange={(next) => setTriggerPosition(next as NonNullable<UploadProps["triggerPosition"]>)}
            aria-label="Trigger position"
          >
            <CRadio value="before">Before the file list</CRadio>
            <CRadio value="after">After the file list</CRadio>
          </CRadioGroup>
        </CFormItem>
        <CFormItem label="List type">
          <CRadioGroup
            value={listType}
            onChange={(next) => setListType(next as NonNullable<UploadProps["listType"]>)}
            aria-label="List type"
          >
            <CRadio value="text">text</CRadio>
            <CRadio value="picture">picture</CRadio>
            <CRadio value="picture-card">picture-card</CRadio>
          </CRadioGroup>
        </CFormItem>
      </CForm>
      <CUpload
        value={files}
        onChange={setFiles}
        triggerPosition={triggerPosition}
        listType={listType}
        accept="image/*"
        multiple
      />
      <p role="status">Selected files: {files.length}</p>
    </CSpace>
  );
}
