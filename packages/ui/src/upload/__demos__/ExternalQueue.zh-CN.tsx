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
      <p style={{ margin: 0 }}>业务端管理上传进度，示例只读取本地文件。</p>
      <CSpace wrap size={8}>
        <CButton size="sm" onClick={addExample}>加入外部上传项</CButton>
        <CButton
          size="sm"
          variant="outline"
          disabled={!uploading}
          onClick={() =>
            setFiles((items) => items.map((file) => (file.status === "uploading" ? { ...file, status: "success", percent: 100 } : file)))
          }
        >
          模拟外部完成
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
          模拟外部重试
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
        队列状态：{files.map((file) => file.name + ": " + file.status + " (" + file.percent + "%)").join(" · ") || "空"}
      </p>
    </CSpace>
  );
}
