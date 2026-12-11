import { useState } from "react";

type AttachmentItem = {
  uid: string;
  name?: string;
  status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed";
  percent: number;
};

const budget: AttachmentItem = {
  uid: "budget",
  name: "Budget.pdf",
  status: "success",
  percent: 100,
};

export default function ExpenseDocumentEditor() {
  const [files, setFiles] = useState<AttachmentItem[]>([budget]);
  return (
    <CSpace direction="column" size={12}>
      <CUpload aria-label="Expense documents" editMode="click" value={files} onChange={setFiles} autoUpload={false} multiple clearable />
      <output>Saved attachments · {files.length}</output>
    </CSpace>
  );
}
