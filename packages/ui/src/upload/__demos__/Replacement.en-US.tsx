import { useState } from "react";

type AttachmentItem = { uid: string; name?: string; status: "ready" | "reading" | "uploading" | "success" | "error" | "canceled" | "removed"; percent: number };

const sampleItems: AttachmentItem[] = [
  { uid: "example", name: "Expense list.txt", status: "success", percent: 100 },
];

export default function Replacement() {
  const [files, setFiles] = useState<AttachmentItem[]>(sampleItems);
  const [replacement, setReplacement] = useState("");
  return (
    <CSpace direction="column" size={12}>
      <CUpload
        aria-label="Expense attachments"
        value={files}
        onChange={setFiles}
        maxFiles={1}
        reupload
        autoUpload={false}
        resolveType="file"
        accept=".txt,image/*"
        onReplace={(next, previous) => setReplacement(previous.name + " → " + next.name)}
      />
      <output aria-live="polite">{replacement}</output>
    </CSpace>
  );
}
