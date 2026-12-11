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
  { uid: "blue", name: "Blue receipt", type: "image/svg+xml", url: image("#4172c9"), status: "success" as const, percent: 100 },
  { uid: "green", name: "Green receipt", url: image("#16845c"), status: "success" as const, percent: 100 },
];
const external = {
  uid: "orange",
  name: "Orange receipt",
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
        aria-label="Receipt images"
        value={files}
        listType="picture"
        showUploadButton={false}
        showRemoveButton={false}
        readOnly
      />
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => upload.current?.preview(files[1])}>
          Preview the green image
        </CButton>
        <CButton size="sm" variant="outline" onClick={() => upload.current?.preview(external)}>
          Preview the external image
        </CButton>
      </CSpace>
    </CSpace>
  );
}
