import { useState } from "react";
import { useUploader } from "@cedar-design/ui-react/upload";

type AttachmentItem = {
  uid: string;
  name?: string;
  url?: string;
  status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed";
  percent: number;
};

const statuses: Record<string, string> = {
  ready: "待上传",
  uploading: "上传中",
  success: "已上传",
  error: "上传失败",
};

function localMap(name: string, color: string) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="24"><rect width="32" height="24" fill="' + color + '"/></svg>';
  return new File([svg], name, { type: "image/svg+xml" });
}

export default function StagedUpload() {
  const [files, setFiles] = useState<AttachmentItem[]>([]);
  const [proposed, setProposed] = useState<AttachmentItem[] | null>(null);
  const [manual, setManual] = useState(false);
  const [requests, setRequests] = useState(0);
  const uploader = useUploader({
    value: files,
    accept: "image/*",
    maxFiles: 1,
    autoUpload: !manual,
    onValueChange(next) {
      if (next.some((item) => item.status === "ready" && !files.some((file) => file.uid === item.uid))) setProposed(next);
      else setFiles(next);
    },
    customRequest({ onSuccess }) {
      setRequests((count) => count + 1);
      onSuccess({ saved: true });
    },
  });
  const current = files[0];
  const proposal = proposed?.[0];

  return (
    <CSpace direction="column" size={12} aria-label="待接纳的上传文件">
      <p style={{ margin: 0 }}>示例在浏览器内模拟上传，仅统计请求次数。</p>
      <CCheckbox checked={manual} onValueChange={(next) => setManual(next === true)}>
        手动上传
      </CCheckbox>
      <input ref={uploader.inputRef} type="file" accept="image/*" hidden onChange={uploader.handleInputChange} />
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" disabled={!!current || !!proposed} onClick={() => void uploader.chooseFile()}>
          打开文件选择器
        </CButton>
        <CButton
          size="sm"
          variant="outline"
          disabled={!!current || !!proposed}
          onClick={() => void uploader.addFiles([localMap("route-a.svg", "#2563eb")])}
        >
          提议加入示例文件
        </CButton>
        <CButton
          size="sm"
          variant="outline"
          disabled={!current || !!proposed}
          onClick={() => {
            if (current) void uploader.replace(current, localMap("route-b.svg", "#047857"));
          }}
        >
          提议替换已接纳文件
        </CButton>
        <CButton
          size="sm"
          disabled={!proposed}
          onClick={() => {
            if (proposed) setFiles(proposed);
            setProposed(null);
          }}
        >
          接纳提议
        </CButton>
        <CButton
          size="sm"
          variant="outline"
          disabled={!proposal}
          onClick={() => {
            if (proposal) void uploader.remove(proposal);
            setProposed(null);
          }}
        >
          丢弃提议
        </CButton>
        <CButton size="sm" disabled={!manual || current?.status !== "ready"} onClick={() => void uploader.submit()}>
          开始上传
        </CButton>
      </CSpace>
      <p role="status" style={{ margin: 0 }}>
        请求数 {requests} · 提议 {proposal?.name ?? "无"} · 已接纳 {current?.name ?? "无"} {current && (statuses[current.status] ?? current.status)}
      </p>
      {current?.url && <img src={current.url} alt="已接纳的文件预览" width={64} height={48} />}
    </CSpace>
  );
}
