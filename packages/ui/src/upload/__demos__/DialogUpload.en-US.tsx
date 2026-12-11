import { useState } from "react";

type AttachmentItem = {
  uid: string;
  name?: string;
  type?: string;
  url?: string;
  status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed";
  percent: number;
};

export default function DialogUpload() {
  const [open, setOpen] = useState(false);
  const [attachments, setAttachments] = useState<AttachmentItem[]>([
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
  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton aria-expanded={open} onClick={() => setOpen(true)}>
          Open attachment dialog
        </CButton>
      </div>
      <p aria-live="polite" style={{ margin: 0 }}>Selected images: {attachments.length}</p>
      <CDialog
        title="Image attachments"
        open={open}
        onOpenChange={setOpen}
        width="min(640px, calc(100vw - 32px))"
        cancelButton={false}
        confirmButtonText="Done"
      >
        <CUpload
          aria-label="Image attachments"
          value={attachments}
          onChange={setAttachments}
          accept="image/*"
          resolveType="data-url"
          draggable
          multiple
          autoUpload={false}
          listType="picture"
          renderTrigger={({ dragOver }) => (
            <span style={{ display: "grid", justifyItems: "center", gap: 12, padding: "28px 12px", textAlign: "center" }}>
              <CIconUpload aria-hidden="true" style={{ fontSize: 36 }} />
              <strong>{dragOver ? "Release to add images" : "Click or drag images here"}</strong>
              <span>Files stay local. Select a thumbnail to preview it.</span>
            </span>
          )}
        />
      </CDialog>
    </CSpace>
  );
}
