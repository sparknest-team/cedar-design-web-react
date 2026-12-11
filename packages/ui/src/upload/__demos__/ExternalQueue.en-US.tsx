import { useRef, useState } from "react";

type AttachmentItem = {
  uid: string;
  name?: string;
  file?: File;
  status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed";
  percent: number;
};

export default function ExternalQueue() {
  const sequence = useRef(0);
  const [files, setFiles] = useState<AttachmentItem[]>([]);
  const uploading = files.some((file) => file.status === "uploading");
  const retryable = files.some((file) => file.status === "error" || file.status === "canceled");

  function addExample() {
    const id = ++sequence.current;
    const file = new File(["Local attachment"], "external-" + id + ".txt", { type: "text/plain" });
    setFiles((current) => [...current, { uid: "external-" + id, name: file.name, file, status: "uploading", percent: 40 }]);
  }

  return (
    <CSpace direction="column" size={12}>
      <p style={{ margin: 0 }}>The application manages upload progress. Files stay local.</p>
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={addExample}>Add sample file</CButton>
        <CButton
          size="sm"
          variant="outline"
          disabled={!uploading}
          onClick={() =>
            setFiles((items) => items.map((file) => (file.status === "uploading" ? { ...file, status: "success", percent: 100 } : file)))
          }
        >
          Complete upload
        </CButton>
        <CButton
          size="sm"
          variant="outline"
          disabled={!retryable}
          onClick={() =>
            setFiles((items) =>
              items.map((file) =>
                file.status === "canceled" || file.status === "error" ? { ...file, status: "uploading", percent: 40 } : file,
              ),
            )
          }
        >
          Retry upload
        </CButton>
      </CSpace>
      <CUpload
        editMode="direct"
        value={files}
        autoUpload={false}
        showRetryButton={false}
        onChange={(items) =>
          setFiles(items.map((file) => (file.status === "ready" ? { ...file, status: "uploading", percent: 40 } : file)))
        }
      />
      <p role="status" style={{ margin: 0 }}>
        Queue: {files.map((file) => file.name + ": " + file.status + " (" + file.percent + "%)").join(" · ") || "Empty"}
      </p>
    </CSpace>
  );
}
