import { type ComponentRef, useRef, useState } from "react";

type AttachmentItem = {
  uid: string;
  name?: string;
  type?: string;
  url?: string;
  status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed";
  percent: number;
};

const positionOptions = [
  { value: "before", label: "列表之前" },
  { value: "after", label: "列表之后" },
];

export default function ExternalTrigger() {
  const [after, setAfter] = useState(false);
  const [files, setFiles] = useState<AttachmentItem[]>([
    {
      uid: "sample",
      name: "landscape.svg",
      type: "image/svg+xml",
      status: "success",
      percent: 100,
      url:
        "data:image/svg+xml," +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="skyblue"/><path d="M0 80L42 22L100 80Z" fill="seagreen"/></svg>',
        ),
    },
  ]);
  const uploader = useRef<ComponentRef<typeof CUpload>>(null);
  const choose = (
    <div>
      <CButton variant="outline" onClick={() => void uploader.current?.chooseFile()}>
        选择报销附件
      </CButton>
    </div>
  );
  return (
    <CSpace direction="column" size={12}>
      <CSpace align="center">
        <span>按钮位置</span>
        <CSelect
          aria-label="按钮位置"
          value={after ? "after" : "before"}
          options={positionOptions}
          clearable={false}
          style={{ width: 130 }}
          onValueChange={(next) => setAfter(next === "after")}
        />
      </CSpace>
      {!after && choose}
      <CUpload
        ref={uploader}
        aria-label="报销附件"
        listType="picture"
        value={files}
        onChange={setFiles}
        showUploadButton={false}
        autoUpload={false}
        multiple
      />
      {after && choose}
    </CSpace>
  );
}
