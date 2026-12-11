import { useState, type ClipboardEvent } from "react";
import { useUploader } from "@cedar-design/ui-react/upload";

const labels: Record<string, string> = {
  "max-files": "Accepts up to 3 images",
  "max-file-size": "Each image must be at most 1 MiB",
  accept: "Only image files are accepted",
};

export default function ClipboardImages() {
  const [error, setError] = useState("");
  const uploader = useUploader({
    accept: "image/*",
    maxFiles: 3,
    maxFileSize: 1024 * 1024,
    autoUpload: false,
    onRejected: (files) => setError(files.map(({ reason }) => labels[reason] ?? "The file could not be read").join(" · ")),
  });

  function add(files: File[]) {
    setError("");
    void uploader.addFiles(files);
  }

  function paste(event: ClipboardEvent<HTMLTextAreaElement>) {
    const files = Array.from(event.clipboardData.files);
    if (!files.length) return;
    event.preventDefault();
    add(files);
  }

  return (
    <CSpace direction="column" size={12} aria-label="Clipboard images">
      <CTextarea aria-label="Paste an image or text" placeholder="Paste an image or text here" onPaste={paste} />
      <CSpace wrap size={8}>
        <CButton
          size="sm"
          onClick={() => {
            const image =
              '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><rect width="24" height="24" fill="#2563eb"/></svg>';
            add([new File([image], "local-example.svg", { type: "image/svg+xml" })]);
          }}
        >
          Add a sample image
        </CButton>
        <CButton
          size="sm"
          variant="outline"
          onClick={() => {
            uploader.reset();
            setError("");
          }}
        >
          Clear attachments
        </CButton>
      </CSpace>
      <p role="status" style={{ margin: 0 }}>
        Files accepted {uploader.fileList.length} · {error}
      </p>
      <ul style={{ margin: 0 }}>{uploader.fileList.map((file) => <li key={file.uid}>{file.name}</li>)}</ul>
    </CSpace>
  );
}
