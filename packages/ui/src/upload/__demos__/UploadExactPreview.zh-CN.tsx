import { type ComponentRef, useRef } from "react";

function image(background: string) {
  return (
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160">' +
        '<rect width="240" height="160" fill="' +
        background +
        '"/></svg>',
    )
  );
}

const files = [
  { uid: "blue", name: "蓝色配送单", type: "image/svg+xml", url: image("#4172c9"), status: "success" as const, percent: 100 },
  { uid: "green", name: "绿色配送单", url: image("#16845c"), status: "success" as const, percent: 100 },
];
const external = {
  uid: "orange",
  name: "橙色配送单",
  url: image("#c26825"),
  status: "success" as const,
  percent: 100,
};

export default function UploadExactPreview() {
  const upload = useRef<ComponentRef<typeof CUpload>>(null);
  return (
    <CSpace direction="column" size={12}>
      <CUpload
        ref={upload}
        aria-label="配送单图片"
        value={files}
        listType="picture"
        showUploadButton={false}
        showRemoveButton={false}
        readOnly
      />
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => upload.current?.preview(files[1])}>
          预览绿色图片
        </CButton>
        <CButton size="sm" variant="outline" onClick={() => upload.current?.preview(external)}>
          预览列表外的图片
        </CButton>
      </CSpace>
    </CSpace>
  );
}
