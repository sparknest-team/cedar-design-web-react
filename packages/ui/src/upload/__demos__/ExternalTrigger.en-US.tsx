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
  { value: "before", label: "Before the list" },
  { value: "after", label: "After the list" },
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
        Choose expense attachments
      </CButton>
    </div>
  );
  return (
    <CSpace direction="column" size={12}>
      <CSpace align="center">
        <span>Button position</span>
        <CSelect
          aria-label="Button position"
          value={after ? "after" : "before"}
          options={positionOptions}
          clearable={false}
          style={{ width: 160 }}
          onValueChange={(next) => setAfter(next === "after")}
        />
      </CSpace>
      {!after && choose}
      <CUpload
        ref={uploader}
        aria-label="Expense attachments"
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
