import { useState } from "react";
import type { UploadFileItem, UploadPreviewEvent } from "@cedar-design/ui-react/upload";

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

export default function CustomSurface() {
  const [files, setFiles] = useState<UploadFileItem[]>(initialFiles);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<UploadFileItem>();

  function handlePreview(file: UploadFileItem, event: UploadPreviewEvent) {
    event.preventDefault();
    setSelected(file);
    setOpen(true);
  }

  return (
    <>
      <CUpload
        value={files}
        onValueChange={setFiles}
        listType="picture-card"
        accept="image/*"
        multiple
        onPreview={handlePreview}
        renderTrigger={() => <span>Choose images</span>}
        renderRemoveButton={({ remove }) => (
          <CButton variant="text" onClick={() => void remove()}>
            Remove
          </CButton>
        )}
      />
      <CDialog
        open={open}
        onOpenChange={setOpen}
        title={selected?.name}
        cancelButton={false}
        confirmButtonText="Close"
      >
        {selected && (
          <CImage
            src={selected.url}
            alt={selected.name}
            objectFit="contain"
            previewDisabled
            style={{ display: "block", maxWidth: "100%", maxHeight: "60vh", margin: "auto" }}
            imgProps={{
              style: { width: "auto", height: "auto", maxWidth: "100%", maxHeight: "60vh", margin: "auto" },
            }}
          />
        )}
      </CDialog>
    </>
  );
}
