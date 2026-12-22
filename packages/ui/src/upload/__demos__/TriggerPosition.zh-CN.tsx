import { useState } from "react";
import type { UploadFileItem, UploadListType, UploadTriggerPosition } from "@cedar-design/ui-react/upload";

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
  const [listType, setListType] = useState<UploadListType>("picture");
  const [triggerPosition, setTriggerPosition] = useState<UploadTriggerPosition>("after");

  return (
    <CSpace className="upload-trigger-position-demo" direction="column">
      <CForm>
        <CFormItem label="入口位置">
          <CRadioGroup
            value={triggerPosition}
            onValueChange={(next) => setTriggerPosition(next as UploadTriggerPosition)}
            aria-label="入口位置"
          >
            <CRadio value="before">文件列表之前</CRadio>
            <CRadio value="after">文件列表之后</CRadio>
          </CRadioGroup>
        </CFormItem>
        <CFormItem label="列表类型">
          <CRadioGroup
            value={listType}
            onValueChange={(next) => setListType(next as UploadListType)}
            aria-label="列表类型"
          >
            <CRadio value="text">text</CRadio>
            <CRadio value="picture">picture</CRadio>
            <CRadio value="picture-card">picture-card</CRadio>
          </CRadioGroup>
        </CFormItem>
      </CForm>
      <CUpload
        value={files}
        onValueChange={setFiles}
        triggerPosition={triggerPosition}
        listType={listType}
        accept="image/*"
        multiple
      />
      <p role="status">已选文件: {files.length}</p>
    </CSpace>
  );
}
