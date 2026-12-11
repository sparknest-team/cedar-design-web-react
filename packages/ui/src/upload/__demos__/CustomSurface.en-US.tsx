import { useState } from "react";

type AttachmentItem = {
  uid: string;
  name?: string;
  type?: string;
  url?: string;
  status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed";
  percent: number;
};

const map =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
  );

const sampleItems: AttachmentItem[] = [
  { uid: "example", name: "Route map.svg", type: "image/svg+xml", url: map, status: "success", percent: 100 },
];

export default function CustomSurface() {
  const [file, setFile] = useState<AttachmentItem>();
  return (
    <section>
      <CUpload
        aria-label="Expense attachments"
        defaultValue={sampleItems}
        autoUpload={false}
        listType="picture"
        initialTriggerInteractive
        renderTrigger={({ chooseFile, disabled, describedBy }) => (
          <CButton variant="outline" aria-describedby={describedBy} disabled={disabled} onClick={chooseFile}>
            Choose expense attachments
          </CButton>
        )}
        renderRemoveButton={({ remove, file: item }) => (
          <CButton size="xs" variant="text" onClick={remove}>
            Remove {item.name}
          </CButton>
        )}
        onPreview={(item, event) => {
          event.preventDefault();
          setFile(item);
        }}
      />
      <CDialog
        open={!!file}
        title={file?.name}
        footer={false}
        onOpenChange={(value) => {
          if (!value) setFile(undefined);
        }}
      >
        {file?.type?.startsWith("image/") && file.url ? (
          <img src={file.url} alt={file.name} style={{ maxWidth: "100%" }} />
        ) : (
          <p>{file?.name}</p>
        )}
      </CDialog>
    </section>
  );
}
