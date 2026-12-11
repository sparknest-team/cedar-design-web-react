import { useState } from "react";

type AttachmentItem = {
  uid: string;
  name?: string;
  status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed";
  percent: number;
};

const budget: AttachmentItem = {
  uid: "budget",
  name: "预算.pdf",
  status: "success",
  percent: 100,
};

export default function ExpenseDocumentEditor() {
  const [files, setFiles] = useState<AttachmentItem[]>([budget]);
  return (
    <CSpace direction="column" size={12}>
      <CUpload aria-label="报销材料" editMode="click" value={files} onChange={setFiles} autoUpload={false} multiple clearable />
      <output>已保存附件 · {files.length}</output>
    </CSpace>
  );
}
