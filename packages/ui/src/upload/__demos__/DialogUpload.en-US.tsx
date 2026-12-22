import { useState } from "react";
import type { UploadFileItem } from "@cedar-design/ui-react/upload";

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

export default function DialogUpload() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles);
  const [open, setOpen] = useState(false);

  return (
    <CSpace direction="column">
      <CButton onClick={() => setOpen(true)}>Open upload dialog</CButton>
      <p>Selected images: {files.length}. Closing keeps the selection; reopen to continue.</p>
      <CDialog
        open={open}
        onOpenChange={setOpen}
        title="Upload images"
        width="min(640px, calc(100vw - 32px))"
        cancelButton={false}
        confirmButtonText="Done"
      >
        <CUpload
          value={files}
          onValueChange={setFiles}
          listType="picture"
          accept="image/*"
          multiple
          draggable
          renderTrigger={({ dragOver }) => (
            <div
              style={{
                display: "grid",
                justifyItems: "center",
                gap: 12,
                padding: "32px 0",
                textAlign: "center",
                overflowWrap: "anywhere",
              }}
            >
              <CIconUpload
                aria-hidden="true"
                style={{ fontSize: 40, color: "var(--c-sys-color-content-secondary)" }}
              />
              <strong style={{ color: "var(--c-sys-color-content-secondary)" }}>
                {dragOver ? "Release to add images" : "Click or drag images here to add them"}
              </strong>
              <p style={{ margin: 0, color: "var(--c-sys-color-content-secondary)" }}>
                Local files only. Click a thumbnail to preview. Do not add sensitive files.
              </p>
            </div>
          )}
        />
      </CDialog>
    </CSpace>
  );
}
