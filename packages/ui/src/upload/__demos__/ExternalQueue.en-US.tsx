import { useRef, useState } from "react";
import type { UploadFileItem } from "@cedar-design/ui-react/upload";

export default function ExternalQueue() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  const sequence = useRef(0);

  const hasUploading = files.some((file) => file.status === "uploading");
  const hasRetryable = files.some((file) => ["error", "canceled"].includes(file.status));

  function handleRead(file: UploadFileItem) {
    setFiles((prev) =>
      prev.map((item) => (item.uid === file.uid ? { ...item, status: "uploading", percent: 40 } : item)),
    );
  }

  function addExample() {
    const id = ++sequence.current;
    const file = new File(["Local external upload demo."], `external-${id}.txt`, { type: "text/plain" });
    const item: UploadFileItem = {
      uid: `external-${id}`,
      name: file.name,
      size: file.size,
      type: file.type,
      file,
      status: "uploading",
      percent: 40,
    };
    setFiles((prev) => [...prev, item]);
  }

  function complete() {
    setFiles((prev) =>
      prev.map((file) => (file.status === "uploading" ? { ...file, status: "success", percent: 100 } : file)),
    );
  }

  function retry() {
    setFiles((prev) =>
      prev.map((file) =>
        ["error", "canceled"].includes(file.status) ? { ...file, status: "uploading", percent: 40 } : file,
      ),
    );
  }

  return (
    <div>
      <p>
        The application manages progress and results. Add a local sample without opening the picker or sending requests.
      </p>
      <CSpace wrap>
        <CButton onClick={addExample}>Add an external upload</CButton>
        <CButton disabled={!hasUploading} onClick={complete}>
          Complete externally
        </CButton>
        <CButton disabled={!hasRetryable} onClick={retry}>
          Retry externally
        </CButton>
      </CSpace>
      <CUpload
        value={files}
        onValueChange={setFiles}
        editMode="direct"
        showRetryButton={false}
        onRead={handleRead}
      />
      <p>
        File states: {files.map((file) => `${file.name}: ${file.status} (${file.percent}%)`).join("; ") || "Empty"}
      </p>
    </div>
  );
}
