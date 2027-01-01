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

export default function ListTypes() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles);
  const [listType, setListType] = useState<NonNullable<UploadProps["listType"]>>("picture");

  return (
    <CSpace className="upload-list-type-demo" direction="column">
      <CForm>
        <CFormItem label="列表类型">
          <CRadioGroup
            value={listType}
            onChange={(next) => setListType(next as NonNullable<UploadProps["listType"]>)}
            aria-label="列表类型"
          >
            <CRadio value="text">text</CRadio>
            <CRadio value="picture">picture</CRadio>
            <CRadio value="picture-card">picture-card</CRadio>
          </CRadioGroup>
        </CFormItem>
      </CForm>
      <p>切换列表类型时保留同一份文件列表。可添加、删除图片后再次切换，预览功能保持可用。</p>
      <CUpload
        value={files}
        onChange={setFiles}
        listType={listType}
        accept="image/*"
        multiple
        imageFit="contain"
      />
      <p role="status">已选图片: {files.length}</p>
    </CSpace>
  );
}
